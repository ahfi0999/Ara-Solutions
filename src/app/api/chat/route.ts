import Anthropic from '@anthropic-ai/sdk';
import { ASSISTANT_PROMPT } from '@/content/assistant';
import { cleanOldChats } from '@/lib/chat-log';
import { crmSettings } from '@/lib/crm';

/**
 * "Ask ARA" chat endpoint. Two providers, chosen with AI_PROVIDER:
 *
 *   AI_PROVIDER=anthropic   Claude through Anthropic's SDK: ANTHROPIC_API_KEY, and ANTHROPIC_MODEL (default
 *                           claude-sonnet-5-5).
 *   anything else           any OpenAI-compatible Chat Completions API (Groq, OpenAI, ...): AI_BASE_URL, AI_API_KEY
 *                           and AI_MODEL (see .env.example).
 *
 * The key stays on the server and is never sent to the browser. Chats are not saved: a visitor who wants the team uses
 * "Talk to an Advisor" (app/api/chat/advisor), which opens a lead and a chat in the CRM. Chats saved to the Google
 * Sheet before that are deleted after 6 months (lib/chat-log). If the provider changes, update the Privacy Policy,
 * which names it (content/privacy).
 */

// Always run on request (never cached at build time): it depends on secret environment settings.
export const dynamic = 'force-dynamic';

const MAX_MESSAGES = 12; // conversation history sent to the model
const MAX_CHARS = 1000; // per visitor message
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 20 }; // per visitor IP
/** Shown when the model declines to answer (Claude's refusal, after its automatic fallback also declined). */
const DECLINED =
  "I Can't Help with That Here. Our Team Can: Tap Talk to an Advisor at the Top of This Chat, or WhatsApp Us.";
/** Added after a reply that stopped partway (Claude declined mid-answer, and its fallback did not take over). */
const CUT_SHORT =
  "\n\nI Couldn't Finish That Answer. Our Team Can Help: Tap Talk to an Advisor at the Top of This Chat, or WhatsApp Us.";

const config = () =>
  (process.env.AI_PROVIDER || '').toLowerCase() === 'anthropic'
    ? {
        provider: 'anthropic' as const,
        baseUrl: '',
        apiKey: process.env.ANTHROPIC_API_KEY || '',
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
      }
    : {
        provider: 'openai-compatible' as const,
        baseUrl: (process.env.AI_BASE_URL || '').replace(/\/+$/, ''),
        apiKey: process.env.AI_API_KEY || '',
        model: process.env.AI_MODEL || '',
      };
type Settings = ReturnType<typeof config>;
const isConfigured = (settings: Settings) =>
  Boolean(settings.apiKey && settings.model && (settings.provider === 'anthropic' || settings.baseUrl));

type ChatMessage = { role: 'user' | 'assistant'; content: string };

// Best-effort, in-memory rate limit (per server instance) to stop abuse running up API costs.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

const UNAVAILABLE = () =>
  Response.json({ error: 'The Assistant Is Unavailable Right Now.' }, { status: 502 });

/**
 * Claude: the reply streams as plain text. Low effort suits a chat that answers in a few sentences; the long system
 * prompt (the site's facts) is cached. If Claude declines, the API tries its fallback model in the same call
 * (server-side fallbacks); if that declines too, the visitor gets DECLINED instead of an empty reply, or CUT_SHORT
 * after the part of the answer already shown (a fallback that takes over mid-answer continues it, with no note).
 */
async function fromClaude(settings: Settings, messages: ChatMessage[]) {
  const client = new Anthropic({ apiKey: settings.apiKey, maxRetries: 1, timeout: 60_000 });
  let events;
  try {
    // Errors before the reply starts (key, model, rate limit) are thrown here, so the visitor gets a clear message.
    events = await client.beta.messages.create({
      model: settings.model,
      max_tokens: 8000,
      system: [{ type: 'text', text: ASSISTANT_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages,
      output_config: { effort: 'low' },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      stream: true,
    });
  } catch (error) {
    console.error('[ask-ara] claude error:', (error as Error).message);
    return UNAVAILABLE();
  }
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wrote = false;
      try {
        for await (const event of events) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            wrote = true;
            controller.enqueue(encoder.encode(event.delta.text));
          } else if (event.type === 'message_delta' && event.delta.stop_reason === 'refusal') {
            controller.enqueue(encoder.encode(wrote ? CUT_SHORT : DECLINED));
          }
        }
        controller.close();
      } catch (error) {
        console.error('[ask-ara] claude stream error:', (error as Error).message);
        controller.error(error);
      }
    },
    cancel() {
      events.controller.abort();
    },
  });
  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

/** Any OpenAI-compatible API (Groq, ...): the provider's server-sent events become a plain text stream. */
async function fromOpenAiCompatible(settings: Settings, messages: ChatMessage[]) {
  let upstream: Response;
  try {
    upstream = await fetch(`${settings.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${settings.apiKey}`,
      },
      body: JSON.stringify({
        model: settings.model,
        messages: [{ role: 'system', content: ASSISTANT_PROMPT }, ...messages],
        // Generous limit: some models (e.g. gpt-oss) also spend tokens on hidden reasoning.
        max_tokens: 1500,
        temperature: 0.4,
        stream: true,
      }),
    });
  } catch (error) {
    console.error('[ask-ara] provider unreachable:', (error as Error).message);
    return UNAVAILABLE();
  }

  if (!upstream.ok || !upstream.body) {
    console.error('[ask-ara] provider error', upstream.status, (await upstream.text()).slice(0, 500));
    return UNAVAILABLE();
  }

  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  const readLine = (line: string, controller: TransformStreamDefaultController<Uint8Array>) => {
    const data = line.trim();
    if (!data.startsWith('data:')) return;
    const payload = data.slice(5).trim();
    if (payload === '[DONE]') return;
    try {
      const text = JSON.parse(payload).choices?.[0]?.delta?.content;
      if (text) controller.enqueue(encoder.encode(text));
    } catch {
      // Ignore keep-alive or partial lines.
    }
  };
  const stream = upstream.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) readLine(line, controller);
      },
      flush(controller) {
        buffer += decoder.decode();
        if (buffer) readLine(buffer, controller);
      },
    }),
  );
  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

/** Lets the website know whether to show the chat input, and "Talk to an Advisor" (needs the CRM link). */
export function GET() {
  return Response.json({ enabled: isConfigured(config()), advisor: Boolean(crmSettings()) });
}

export async function POST(request: Request) {
  const settings = config();
  if (!isConfigured(settings)) {
    return Response.json({ error: 'The Assistant Is Not Configured Yet.' }, { status: 503 });
  }

  const ip = (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  if (rateLimited(ip)) {
    return Response.json(
      { error: "You've Sent a Lot of Messages. Please Wait a Few Minutes, or WhatsApp Our Team." },
      { status: 429 },
    );
  }

  let body: { messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid Request.' }, { status: 400 });
  }
  const messages: ChatMessage[] = (Array.isArray(body?.messages) ? body.messages : [])
    .filter(
      (m: { role?: unknown; content?: unknown }): m is ChatMessage =>
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim() !== '',
    )
    .slice(-MAX_MESSAGES)
    .map((m: ChatMessage) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  // Claude needs the conversation to start with the visitor; a trimmed history may start with an answer.
  while (messages[0]?.role === 'assistant') messages.shift();
  if (messages.length === 0 || messages.at(-1)?.role !== 'user') {
    return Response.json({ error: 'Please Type a Question.' }, { status: 400 });
  }
  // Old saved chats are deleted on time (at most once a day); a failure never affects the visitor's chat.
  cleanOldChats().catch((error: Error) =>
    console.error('[ask-ara] could not delete old chats:', error.message),
  );

  return settings.provider === 'anthropic'
    ? fromClaude(settings, messages)
    : fromOpenAiCompatible(settings, messages);
}
