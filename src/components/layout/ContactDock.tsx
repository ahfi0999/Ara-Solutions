'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Headset, LogOut, Mail, Minus, Phone, RotateCcw, Send, X } from 'lucide-react';
import { STARTER_QUESTIONS } from '@/content/assistant';
import { getProgram } from '@/content/programs';
import { getService } from '@/content/services';
import { lineFor, site, staffingLine, trainingLine, whatsappLink } from '@/content/site';
import {
  REPLY_CHANNELS,
  mobileIn,
  validateAdvisorRequest,
  type AdvisorErrors,
  type AdvisorForm,
  type ReplyChannel,
  type TeamMessage,
} from '@/lib/advisor-chat';
import { cn } from '@/lib/cn';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

type Message = { role: 'user' | 'assistant'; content: string };

/**
 * The visitor's chat with the team after "Talk to an Advisor" (lib/advisor-chat): kept in this browser while the CRM
 * keeps it open (7 days), so it survives a reload or another page. `question` is the message the chat opened with.
 */
type Advisor = { token: string; expiresAt: string; name: string; question: string };

const ADVISOR_KEY = 'ara-advisor-chat';
const SEEN_KEY = 'ara-advisor-seen';

function loadAdvisor(): Advisor | null {
  try {
    const saved = JSON.parse(localStorage.getItem(ADVISOR_KEY) || 'null');
    if (saved?.token && new Date(saved.expiresAt).getTime() > Date.now()) return saved as Advisor;
  } catch {
    // Storage blocked or unreadable: start without a team chat.
  }
  return null;
}

function storeAdvisor(advisor: Advisor | null) {
  try {
    if (advisor) localStorage.setItem(ADVISOR_KEY, JSON.stringify(advisor));
    else localStorage.removeItem(ADVISOR_KEY);
    localStorage.setItem(SEEN_KEY, '0');
  } catch {
    // Storage blocked: the team chat still works until this page is closed.
  }
}

/** Pre-filled WhatsApp message based on the page, so the team knows what the visitor wants. */
function whatsappMessage(path: string) {
  const programSlug = path.match(/\/training-placement\/([^/]+)/)?.[1];
  const program = programSlug ? getProgram(programSlug) : undefined;
  if (program) return `Hi ARA Solutions, I'm interested in ${program.name}. Please share the details.`;
  if (path.startsWith('/training-placement'))
    return "Hi ARA Solutions, I'd like to know about your training and placement programs.";
  const serviceSlug = path.match(/\/services\/([^/]+)/)?.[1];
  const service = serviceSlug ? getService(serviceSlug) : undefined;
  if (service) return `Hi ARA Solutions, I'd like to discuss your ${service.name} service.`;
  if (path.startsWith('/careers'))
    return "Hi ARA Solutions, I'd like to know about job openings at ARA Solutions.";
  return "Hi ARA Solutions, I'd like to know more about your services.";
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LINES = [staffingLine, trainingLine];
const digitsOf = (value: string) => value.replace(/\D/g, '');
/** A phone number in any spacing, with an optional +. */
const phonePattern = (phone: string) =>
  String.raw`\+?` +
  digitsOf(phone)
    .split('')
    .join(String.raw`[\s-]?`);
// Matches **bold**, the company email, either company phone line and web links.
const TOKEN = new RegExp(
  [
    String.raw`\*\*[^*]+\*\*`,
    escapeRegExp(site.email),
    ...LINES.map((line) => phonePattern(line.phone)),
    String.raw`https?:\/\/[^\s)]+`,
  ].join('|'),
  'g',
);

/** Renders an assistant reply: **bold** becomes bold; phone, email and links become tappable. */
function FormattedText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  const link = 'font-medium text-navy underline underline-offset-2';
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const token = match[0];
    if (token.startsWith('**')) parts.push(<strong key={index}>{token.slice(2, -2)}</strong>);
    else if (token === site.email)
      parts.push(
        <a key={index} href={site.emailHref} className={link}>
          {token}
        </a>,
      );
    else if (token.startsWith('http'))
      parts.push(
        <a key={index} href={token} target="_blank" rel="noopener noreferrer" className={link}>
          {token}
        </a>,
      );
    else {
      // A phone number: link it to whichever line it is.
      const line = LINES.find((l) => digitsOf(token).endsWith(digitsOf(l.phone).slice(-10))) ?? staffingLine;
      parts.push(
        <a key={index} href={line.phoneHref} className={link}>
          {token}
        </a>,
      );
    }
    last = index + token.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.56.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.43-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.43 9.43Zm8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.32 11.32 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02Z" />
    </svg>
  );
}

const field =
  'h-10 w-full rounded-xl border bg-canvas px-3 text-base text-text outline-none placeholder:text-faint focus:border-navy sm:text-sm';

/**
 * "Talk to an Advisor" (Edify's website chat step, in ARA's look): name, phone, optional email, how the team should
 * reply, and course updates by email or WhatsApp if the visitor wants them. The visitor's latest question and Ask
 * ARA's answer go with it, so the team sees what was asked.
 */
function AdvisorFormCard({
  phone,
  onSubmit,
  onCancel,
}: {
  phone: string;
  onSubmit: (form: AdvisorForm) => Promise<{ errors?: AdvisorErrors; message?: string } | void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<AdvisorForm>({
    name: '',
    phone,
    email: '',
    replyChannels: ['web', 'calls'],
    updatesByEmail: false,
    updatesByWhatsapp: false,
    company: '',
  });
  const [errors, setErrors] = useState<AdvisorErrors>({});
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const cardRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    cardRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    nameRef.current?.focus({ preventScroll: true });
  }, []);

  const set = <K extends keyof AdvisorForm>(key: K, value: AdvisorForm[K]) =>
    setForm((current) => ({ ...current, [key]: value }));
  const toggle = (channel: ReplyChannel) =>
    set(
      'replyChannels',
      form.replyChannels.includes(channel)
        ? form.replyChannels.filter((item) => item !== channel)
        : [...form.replyChannels, channel],
    );

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const { errors: found } = validateAdvisorRequest({ ...form });
    setErrors(found ?? {});
    setMessage('');
    if (found) return;
    setSending(true);
    const result = await onSubmit(form);
    setSending(false);
    if (result?.errors) setErrors(result.errors);
    if (result?.message) setMessage(result.message);
  };

  const fieldError = (key: keyof AdvisorErrors) =>
    errors[key] ? (
      <p id={`advisor-${key}-error`} className="mt-1 text-[12px] text-brand-600">
        {errors[key]}
      </p>
    ) : null;
  const tone = (key: keyof AdvisorErrors) => (errors[key] ? 'border-brand' : 'border-line');

  return (
    <form
      ref={cardRef}
      onSubmit={submit}
      noValidate
      aria-labelledby="advisor-title"
      className="scroll-mt-3 space-y-3 rounded-2xl border border-line bg-paper p-4 shadow-soft"
    >
      <div>
        <p id="advisor-title" className="text-[15px] font-semibold text-text">
          Get Personal Guidance
        </p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
          Your Latest Question, Ask ARA&apos;s Answer and the Page You&apos;re on Will Be Shared with the ARA
          Team. Never Send Payment Details, Passwords, PINs or OTPs.
        </p>
      </div>

      <div>
        <label htmlFor="advisor-name" className="mb-1 block text-[13px] font-medium text-text">
          Full Name
        </label>
        <input
          id="advisor-name"
          ref={nameRef}
          value={form.name}
          onChange={(event) => set('name', event.target.value)}
          autoComplete="name"
          maxLength={80}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'advisor-name-error' : undefined}
          className={cn(field, tone('name'))}
        />
        {fieldError('name')}
      </div>

      <div>
        <label htmlFor="advisor-phone" className="mb-1 block text-[13px] font-medium text-text">
          Phone Number
        </label>
        <input
          id="advisor-phone"
          type="tel"
          inputMode="tel"
          value={form.phone}
          onChange={(event) => set('phone', event.target.value)}
          autoComplete="tel"
          maxLength={20}
          placeholder="10-Digit Mobile Number"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'advisor-phone-error' : undefined}
          className={cn(field, tone('phone'))}
        />
        {fieldError('phone')}
      </div>

      <div>
        <label htmlFor="advisor-email" className="mb-1 block text-[13px] font-medium text-text">
          Email <span className="font-normal text-faint">(Optional)</span>
        </label>
        <input
          id="advisor-email"
          type="email"
          inputMode="email"
          value={form.email}
          onChange={(event) => set('email', event.target.value)}
          autoComplete="email"
          maxLength={120}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'advisor-email-error' : undefined}
          className={cn(field, tone('email'))}
        />
        {fieldError('email')}
      </div>

      <fieldset aria-describedby={errors.replyChannels ? 'advisor-replyChannels-error' : undefined}>
        <legend className="mb-1.5 text-[13px] font-medium text-text">How Should We Reply?</legend>
        <div className="flex flex-wrap gap-2">
          {REPLY_CHANNELS.map((channel) => {
            const on = form.replyChannels.includes(channel.value);
            return (
              <label
                key={channel.value}
                className={cn(
                  'flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy',
                  on ? 'border-navy bg-navy text-white' : 'border-line bg-paper text-text hover:border-navy',
                )}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => toggle(channel.value)}
                  className="sr-only"
                />
                {channel.label}
              </label>
            );
          })}
        </div>
        {fieldError('replyChannels')}
      </fieldset>

      <fieldset>
        <legend className="mb-1.5 text-[13px] font-medium text-text">
          Course Updates and Offers <span className="font-normal text-faint">(Optional)</span>
        </legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {(
            [
              ['updatesByEmail', 'By Email'],
              ['updatesByWhatsapp', 'By WhatsApp'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex cursor-pointer items-center gap-2 text-[13px] text-text">
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(event) => set(key, event.target.checked)}
                className="size-4 accent-navy"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <input
        type="text"
        name="company"
        value={form.company}
        onChange={(event) => set('company', event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />

      {message && <p className="rounded-lg bg-brand/10 px-3 py-2 text-[13px] text-brand-600">{message}</p>}

      <div className="flex items-center gap-2 pt-1">
        <button
          type="submit"
          disabled={sending}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-70"
        >
          <Headset className="size-4" />
          {sending ? 'Sending…' : 'Request an Advisor'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="h-10 rounded-full px-4 text-sm font-semibold text-muted hover:bg-canvas hover:text-text"
        >
          Cancel
        </button>
      </div>
      <p className="text-[11px] leading-relaxed text-faint">
        By Sending, You Agree That Our Team May Contact You About This Request in the Ways You Chose.{' '}
        <a href="/privacy/" className="underline underline-offset-2 hover:text-text">
          Privacy Policy
        </a>
      </p>
    </form>
  );
}

/**
 * Chat window: conversation with "Ask ARA", starter questions, "Talk to an Advisor" (a chat with the team through
 * the CRM) and a hand-off to WhatsApp.
 */
function ChatPanel({
  messages,
  pending,
  error,
  onSend,
  onClose,
  whatsapp,
  advisorEnabled,
  advisor,
  team,
  teamError,
  formOpen,
  formPhone,
  onOpenForm,
  onCloseForm,
  onRequestAdvisor,
  onNewChat,
  onEndChat,
  unsent,
  onUnsentRestored,
}: {
  messages: Message[];
  pending: boolean;
  error: string;
  onSend: (text: string) => void;
  onClose: () => void;
  /** WhatsApp number for the hand-off (the page's line). */
  whatsapp: string;
  /** "Talk to an Advisor" is on (the website is linked to the CRM). */
  advisorEnabled: boolean;
  /** The visitor's chat with the team, once they asked for an advisor. */
  advisor: Advisor | null;
  team: TeamMessage[];
  teamError: string;
  formOpen: boolean;
  formPhone: string;
  onOpenForm: () => void;
  onCloseForm: () => void;
  onRequestAdvisor: (form: AdvisorForm) => Promise<{ errors?: AdvisorErrors; message?: string } | void>;
  onNewChat: () => void;
  /** Leaves the chat with the team and goes back to Ask ARA (the CRM keeps the request and the chat). */
  onEndChat: () => void;
  /** A message to the team that was not sent: it goes back in the typing box, to send again. */
  unsent: string | null;
  onUnsentRestored: () => void;
}) {
  const [draft, setDraft] = useState('');
  const [confirmEnd, setConfirmEnd] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => inputRef.current?.focus(), []);
  // Scroll down only when something new appears: the team chat is checked every few seconds, and the visitor must
  // be able to scroll up and read in between.
  const lastTeamId = team.at(-1)?.id;
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, pending, team.length, lastTeamId, advisor]);

  useEffect(() => {
    if (!unsent) return;
    setDraft((current) => current || unsent);
    onUnsentRestored();
  }, [unsent, onUnsentRestored]);

  // A chat that ends by itself (expired) never leaves the question open for the next one.
  useEffect(() => {
    if (!advisor) setConfirmEnd(false);
  }, [advisor]);

  const closeConfirm = (end: boolean) => {
    setConfirmEnd(false);
    if (end) onEndChat();
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || (pending && !advisor)) return;
    onSend(draft.trim());
    setDraft('');
  };

  const userQuestions = messages.filter((m) => m.role === 'user').map((m) => `- ${m.content}`);
  const handoff = whatsappLink(
    userQuestions.length
      ? `Hi ARA Solutions, I was chatting with Ask ARA on your website. My questions:\n${userQuestions.slice(-5).join('\n')}`
      : "Hi ARA Solutions, I'd like to talk to your team.",
    whatsapp,
  );
  // The team chat opens with the visitor's question; when that question is already on screen above, skip it.
  const thread =
    team[0]?.from === 'visitor' &&
    team[0].body === advisor?.question &&
    messages.some((m) => m.role === 'user' && m.content === advisor?.question)
      ? team.slice(1)
      : team;
  const firstName = advisor?.name.split(' ')[0] ?? '';
  const showForm = formOpen && !advisor;

  return (
    <motion.section
      role="dialog"
      aria-label="Ask ARA assistant"
      data-lenis-prevent
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[60] flex flex-col bg-paper sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(640px,calc(100vh-3rem))] sm:w-[400px] sm:overflow-hidden sm:rounded-3xl sm:border sm:border-line sm:shadow-lift"
    >
      <header className="flex items-center gap-2 bg-ink px-4 py-3.5 text-white">
        <AraMark className="size-9 max-[399px]:hidden" />
        <div className="min-w-0 flex-1 pl-0.5">
          <p className="truncate text-sm font-semibold">Ask ARA</p>
          <p className="truncate text-xs text-white/60">
            {advisor ? 'Connected to Our Team' : 'AI Assistant · Replies Instantly'}
          </p>
        </div>
        {advisorEnabled && !advisor && (
          <button
            type="button"
            onClick={onOpenForm}
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 text-[12px] font-semibold transition-colors hover:bg-white/20"
          >
            <Headset className="size-3.5" />
            Talk to an Advisor
          </button>
        )}
        {advisor && (
          <button
            type="button"
            onClick={() => setConfirmEnd(true)}
            aria-expanded={confirmEnd}
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 text-[12px] font-semibold transition-colors hover:bg-white/20"
          >
            <LogOut className="size-3.5" />
            End Chat
          </button>
        )}
        {!advisor && (messages.length > 0 || formOpen) && (
          <button
            type="button"
            onClick={onNewChat}
            aria-label="New chat"
            title="New Chat"
            className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
          >
            <RotateCcw className="size-4" />
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
        >
          <X className="size-5" />
        </button>
      </header>

      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-canvas px-4 py-4">
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-paper px-3.5 py-2.5 text-sm leading-relaxed text-text shadow-soft">
          Hi! I&apos;m ARA&apos;s Assistant. Ask Me About Our Staffing Services or Our Training and Placement
          Programs.
        </div>
        {messages.length === 0 && !advisor && !showForm && (
          <div className="flex flex-wrap gap-2 pt-1">
            {STARTER_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => onSend(question)}
                className="rounded-full border border-line bg-paper px-3 py-1.5 text-left text-[13px] text-navy transition-colors hover:border-navy"
              >
                {question}
              </button>
            ))}
          </div>
        )}
        {messages.map((message, index) => (
          <div
            key={index}
            className={cn(
              'max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
              message.role === 'user'
                ? 'ml-auto rounded-tr-sm bg-ink text-white'
                : 'rounded-tl-sm bg-paper text-text shadow-soft',
            )}
          >
            {message.role === 'assistant' ? <FormattedText text={message.content} /> : message.content}
          </div>
        ))}
        {pending && messages.at(-1)?.role === 'user' && (
          <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-tl-sm bg-paper py-3.5 shadow-soft">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className="size-1.5 animate-bounce rounded-full bg-faint"
                style={{ animationDelay: `${dot * 0.15}s` }}
              />
            ))}
          </div>
        )}
        {error && <p className="rounded-lg bg-brand/10 px-3 py-2 text-[13px] text-brand-600">{error}</p>}

        {advisor && (
          <>
            <div className="flex items-center gap-3 pt-1 text-[11px] font-semibold uppercase tracking-wider text-faint">
              <span className="h-px flex-1 bg-line" />
              Connected to Our Team
              <span className="h-px flex-1 bg-line" />
            </div>
            <div className="rounded-2xl border border-line bg-paper px-3.5 py-3 text-[13px] leading-relaxed text-text">
              <strong>Thanks, {firstName}.</strong> Your Request Is with the ARA Team. A Counsellor Will Reply
              Here, or Contact You the Way You Chose. You Can Close This Window: This Chat Stays Here for 7
              Days.
            </div>
            {thread.map((message) =>
              message.from === 'team' ? (
                <div key={message.id} className="max-w-[85%]">
                  <p className="mb-1 pl-1 text-[11px] font-semibold text-navy">ARA Team</p>
                  <div className="whitespace-pre-line rounded-2xl rounded-tl-sm bg-paper px-3.5 py-2.5 text-sm leading-relaxed text-text shadow-soft">
                    <FormattedText text={message.body} />
                  </div>
                </div>
              ) : (
                <div
                  key={message.id}
                  className={cn(
                    'ml-auto max-w-[85%] whitespace-pre-line rounded-2xl rounded-tr-sm bg-ink px-3.5 py-2.5 text-sm leading-relaxed text-white',
                    message.id.startsWith('local-') && 'opacity-70',
                  )}
                >
                  {message.body}
                </div>
              ),
            )}
          </>
        )}
        {teamError && (
          <p className="rounded-lg bg-brand/10 px-3 py-2 text-[13px] text-brand-600">{teamError}</p>
        )}

        {showForm && <AdvisorFormCard phone={formPhone} onSubmit={onRequestAdvisor} onCancel={onCloseForm} />}
      </div>

      {!showForm && advisor && confirmEnd && (
        <div className="border-t border-line bg-paper px-3 pb-3 pt-3">
          <div role="group" aria-labelledby="end-chat-title" className="rounded-2xl bg-canvas p-3.5">
            <p id="end-chat-title" className="text-[14px] font-semibold text-text">
              End This Chat?
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
              Replies from Our Team Will No Longer Show Here. Your Request Stays with Our Team.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => closeConfirm(true)}
                className="h-10 flex-1 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
              >
                End Chat
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => closeConfirm(false)}
                className="h-10 flex-1 rounded-full border border-line px-4 text-sm font-semibold text-text transition-colors hover:border-navy"
              >
                Keep Chatting
              </button>
            </div>
          </div>
        </div>
      )}

      {!showForm && !(advisor && confirmEnd) && (
        <div className="border-t border-line bg-paper px-3 pb-3 pt-3">
          <a
            href={handoff}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/10 py-2 text-[13px] font-semibold text-[#128C4B] transition-colors hover:bg-[#25D366]/20"
          >
            <WhatsAppIcon className="size-4" />
            {advisor ? 'Continue on WhatsApp' : 'Talk to Our Team on WhatsApp'}
          </a>
          <form onSubmit={submit} className="flex items-center gap-2">
            <label htmlFor="ask-ara-input" className="sr-only">
              {advisor ? 'Your message to our team' : 'Your question'}
            </label>
            <input
              id="ask-ara-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={advisor ? 2000 : 1000}
              placeholder={advisor ? 'Message Our Team…' : 'Type Your Question…'}
              autoComplete="off"
              className="h-11 min-w-0 flex-1 rounded-full border border-line bg-canvas px-4 text-sm text-text outline-none placeholder:text-faint focus:border-navy"
            />
            <button
              type="submit"
              disabled={!draft.trim() || (pending && !advisor)}
              aria-label="Send"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-600 disabled:bg-line disabled:text-faint"
            >
              <ArrowUp className="size-5" />
            </button>
          </form>
          <p className="mt-2 text-center text-[11px] text-faint">
            {advisor ? 'Your Messages Go to the ARA Team. ' : 'AI Can Make Mistakes. '}
            <a href="/privacy/" className="underline underline-offset-2 hover:text-text">
              Privacy Policy
            </a>
          </p>
        </div>
      )}
    </motion.section>
  );
}

/** The Ask ARA icon: the ARA logo mark on a white circle (the chat header, the corner button, the phone bar). */
function AraMark({ className }: { className?: string }) {
  return (
    <span className={cn('flex shrink-0 items-center justify-center rounded-full bg-white', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="Ask ARA" title="Ask ARA" className="size-[68%]" />
    </span>
  );
}

/** A small red dot: the team replied while the chat was closed. */
function UnreadDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('absolute size-3 rounded-full bg-brand ring-2 ring-paper', className)}
    />
  );
}

/** Contact panel (call, WhatsApp, email) plus the "Ask ARA" assistant, as on the original site. */
export function ContactDock() {
  const pathname = usePathname();
  // Training & Placement pages use the training line; everything else the main (staffing) line.
  const line = lineFor(pathname);
  const { open: openEnquiry } = useEnquiry();
  const [chatEnabled, setChatEnabled] = useState(false);
  const [advisorEnabled, setAdvisorEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [minimised, setMinimised] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState('');
  // "Talk to an Advisor": the form, the chat with the team and the messages still on their way.
  const [formOpen, setFormOpen] = useState(false);
  const [formPhone, setFormPhone] = useState('');
  const [advisor, setAdvisor] = useState<Advisor | null>(null);
  const [team, setTeam] = useState<TeamMessage[]>([]);
  const [outgoing, setOutgoing] = useState<TeamMessage[]>([]);
  const [teamError, setTeamError] = useState('');
  const [unread, setUnread] = useState(false);
  const [unsent, setUnsent] = useState<string | null>(null);
  const seenReplies = useRef(0);
  /** The open team chat's token: a check for replies that returns after the chat ended is ignored. */
  const activeToken = useRef<string | null>(null);

  // Only show the assistant when an AI provider is configured on the server, and "Talk to an Advisor" when the
  // CRM is linked.
  useEffect(() => {
    fetch('/api/chat/')
      .then((response) => (response.ok ? response.json() : { enabled: false }))
      .then((data) => {
        setChatEnabled(Boolean(data.enabled));
        setAdvisorEnabled(Boolean(data.advisor));
      })
      .catch(() => setChatEnabled(false));
    // Start as the small round button on shorter laptops and tablets, so the box never covers the page;
    // big screens start with it open. A visitor's own choice (for this visit) always wins.
    const stored = sessionStorage.getItem('ara-dock-min');
    setMinimised(stored !== null ? stored === '1' : window.innerHeight < 860 || window.innerWidth < 1280);
    setAdvisor(loadAdvisor());
    try {
      seenReplies.current = Number(localStorage.getItem(SEEN_KEY)) || 0;
    } catch {
      seenReplies.current = 0;
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const minimise = (value: boolean) => {
    setMinimised(value);
    sessionStorage.setItem('ara-dock-min', value ? '1' : '0');
  };

  useEffect(() => {
    activeToken.current = advisor?.token ?? null;
  }, [advisor]);

  /** Leaves the chat with the team in this browser; the CRM keeps the request and the chat. */
  const leaveTeamChat = useCallback(() => {
    storeAdvisor(null);
    activeToken.current = null;
    seenReplies.current = 0;
    setAdvisor(null);
    setTeam([]);
    setOutgoing([]);
    setTeamError('');
    setUnread(false);
  }, []);

  const endAdvisor = useCallback(
    (notice: string) => {
      leaveTeamChat();
      setTeamError(notice);
    },
    [leaveTeamChat],
  );

  const clearUnsent = useCallback(() => setUnsent(null), []);

  /** Loads the chat with the team (the CRM keeps it; this asks for the latest). */
  const pollTeam = useCallback(
    async (current: Advisor) => {
      try {
        const response = await fetch('/api/chat/advisor/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'poll', token: current.token }),
        });
        // The visitor ended this chat while the check was on its way.
        if (activeToken.current !== current.token) return;
        if (response.status === 410)
          return endAdvisor('This Chat Has Ended. Ask ARA Again, or Tap Talk to an Advisor.');
        if (!response.ok) return;
        const data = await response.json();
        if (activeToken.current === current.token && Array.isArray(data.messages)) setTeam(data.messages);
      } catch {
        // Offline for a moment: the next check tries again.
      }
    },
    [endAdvisor],
  );

  // While a team chat is open, check for replies: every 3 seconds with the chat on screen, else every 15, and
  // straight away when the visitor comes back to this tab.
  useEffect(() => {
    if (!advisor) return undefined;
    pollTeam(advisor);
    const timer = window.setInterval(
      () => document.visibilityState === 'visible' && pollTeam(advisor),
      open ? 3000 : 15000,
    );
    const onVisible = () => document.visibilityState === 'visible' && pollTeam(advisor);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [advisor, open, pollTeam]);

  // A reply that arrives while the chat is closed shows a red dot until the chat is opened.
  useEffect(() => {
    const replies = team.filter((message) => message.from === 'team').length;
    if (open || replies <= seenReplies.current) {
      if (open && replies !== seenReplies.current) {
        seenReplies.current = replies;
        try {
          localStorage.setItem(SEEN_KEY, String(replies));
        } catch {
          // Storage blocked: the dot may show again after a reload.
        }
      }
      if (open) setUnread(false);
      return;
    }
    setUnread(true);
  }, [team, open]);

  const sendToTeam = async (current: Advisor, text: string) => {
    const local: TeamMessage = { id: `local-${Date.now()}`, from: 'visitor', body: text, sentAt: '' };
    setOutgoing((list) => [...list, local]);
    setTeamError('');
    try {
      const response = await fetch('/api/chat/advisor/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', token: current.token, body: text }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 410) {
        setUnsent(text);
        return endAdvisor('This Chat Has Ended. Ask ARA Again, or Tap Talk to an Advisor.');
      }
      if (!response.ok) throw new Error(data.message || 'Your Message Was Not Sent. Please Try Again.');
      await pollTeam(current);
    } catch (err) {
      // The message goes back in the typing box, so the visitor only taps Send again.
      setUnsent(text);
      setTeamError(`${(err as Error).message} You Can Also WhatsApp Us or Call ${line.phone}.`);
    } finally {
      setOutgoing((list) => list.filter((message) => message.id !== local.id));
    }
  };

  const send = async (text: string) => {
    setOpen(true);
    if (advisor) return sendToTeam(advisor, text);
    const history: Message[] = [...messages, { role: 'user', content: text }];
    // A visitor who types their mobile number wants a call: the advisor form opens with it filled in.
    const mobile = advisorEnabled ? mobileIn(text) : '';
    setMessages(history);
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'Something Went Wrong.');
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = '';
      setMessages([...history, { role: 'assistant', content: '' }]);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: 'assistant', content: reply }]);
      }
      if (!reply.trim()) throw new Error('No Reply Received.');
    } catch (err) {
      setMessages(history);
      setError(`${(err as Error).message} You Can Also Reach Us on WhatsApp or Call ${line.phone}.`);
    } finally {
      setPending(false);
      if (mobile) {
        setFormPhone(mobile);
        setFormOpen(true);
      }
    }
  };

  const openForm = () => {
    setFormPhone('');
    setFormOpen(true);
    setTeamError('');
    setOpen(true);
  };

  /** Sends the form: a lead and a chat in the CRM. Returns errors to show on the form. */
  const requestAdvisor = async (form: AdvisorForm) => {
    let question = '';
    let answer = '';
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      if (messages[index].role === 'user') {
        question = messages[index].content;
        answer = messages.slice(index + 1).find((m) => m.role === 'assistant')?.content ?? '';
        break;
      }
    }
    try {
      const response = await fetch('/api/chat/advisor/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'request', ...form, question, answer, page: pathname }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 422) return { errors: data.errors as AdvisorErrors };
      if (!response.ok) throw new Error(data.message || 'Something Went Wrong.');
      setFormOpen(false);
      if (!data.token) return undefined;
      const next: Advisor = {
        token: data.token,
        expiresAt: data.expiresAt,
        name: form.name.trim(),
        question: question || "I'd Like to Talk to an Advisor.",
      };
      storeAdvisor(next);
      seenReplies.current = 0;
      setTeamError('');
      setAdvisor(next);
      return undefined;
    } catch (err) {
      return { message: `${(err as Error).message} You Can Also WhatsApp Us or Call ${line.phone}.` };
    }
  };

  const newChat = () => {
    setMessages([]);
    setError('');
    setTeamError('');
    setFormOpen(false);
  };

  const wa = whatsappLink(whatsappMessage(pathname), line.whatsapp);
  const actions = [
    { label: 'Call', href: line.phoneHref, icon: Phone, tone: 'text-text hover:border-navy' },
    {
      label: 'WhatsApp',
      href: wa,
      icon: WhatsAppIcon,
      tone: 'text-[#128C4B] hover:border-[#25D366]',
      external: true,
    },
    { label: 'Email', href: site.emailHref, icon: Mail, tone: 'text-navy hover:border-navy' },
  ];

  const submitDraft = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return setOpen(true);
    send(draft.trim());
    setDraft('');
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <ChatPanel
            messages={messages}
            pending={pending}
            error={error}
            onSend={send}
            onClose={() => setOpen(false)}
            whatsapp={line.whatsapp}
            advisorEnabled={advisorEnabled}
            advisor={advisor}
            team={[...team, ...outgoing]}
            teamError={teamError}
            formOpen={formOpen}
            formPhone={formPhone}
            onOpenForm={openForm}
            onCloseForm={() => setFormOpen(false)}
            onRequestAdvisor={requestAdvisor}
            onNewChat={newChat}
            onEndChat={leaveTeamChat}
            unsent={unsent}
            onUnsentRestored={clearUnsent}
          />
        )}
      </AnimatePresence>

      {/* Desktop: contact chips + "Ask ARA" box, can be minimised to a single button. */}
      {!open && (
        <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
          <AnimatePresence mode="wait" initial={false}>
            {minimised ? (
              <motion.div
                key="min"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex flex-col items-center gap-3"
              >
                {/* Call button above the Ask ARA circle (client, 3 Dec 2026). Without chat the circle is already a phone. */}
                {chatEnabled && (
                  <a
                    href={line.phoneHref}
                    aria-label={`Call ${line.phone}`}
                    title={`Call ${line.phone}`}
                    className="flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[0_14px_28px_-10px_rgb(220_38_38/0.6)] transition-[scale,background-color] duration-300 hover:scale-110 hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    <Phone className="size-5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => (unread ? setOpen(true) : minimise(false))}
                  aria-label={unread ? 'Contact us: new reply from our team' : 'Contact us'}
                  className="group relative rounded-full"
                >
                  {/* The circle floats gently up and down (still for people who turn off animations). */}
                  <span
                    className={cn(
                      'flex size-16 animate-[float_3.5s_ease-in-out_infinite] items-center justify-center rounded-full shadow-[0_18px_36px_-10px_rgb(13_17_80/0.55)] transition-[scale] duration-300 group-hover:scale-110',
                      chatEnabled ? 'bg-white ring-1 ring-line' : 'bg-ink text-white',
                    )}
                  >
                    {chatEnabled ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src="/logo-mark.png" alt="Ask ARA" title="Ask ARA" className="size-11" />
                    ) : (
                      <Phone className="size-6" />
                    )}
                  </span>
                  {unread && <UnreadDot className="right-0.5 top-0.5" />}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="panel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="w-[380px] rounded-3xl border border-line bg-paper/95 p-3 shadow-lift backdrop-blur"
              >
                <div className="relative flex items-center justify-center px-8 pb-2">
                  <p className="text-[13px] font-semibold text-text">Talk to ARA Solutions</p>
                  <button
                    type="button"
                    onClick={() => minimise(true)}
                    aria-label="Minimise"
                    className="absolute right-0 top-1/2 flex size-7 -translate-y-[calc(50%+4px)] items-center justify-center rounded-full text-faint hover:bg-canvas hover:text-text"
                  >
                    <Minus className="size-4" />
                  </button>
                </div>
                {unread && (
                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="mb-2 flex w-full items-center justify-center gap-2 rounded-full bg-brand/10 py-2 text-[13px] font-semibold text-brand-600 transition-colors hover:bg-brand/15"
                  >
                    <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                    New Reply from Our Team
                  </button>
                )}
                <div className="flex gap-2">
                  {actions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <a
                        key={action.label}
                        href={action.href}
                        {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className={cn(
                          'flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-paper text-[13px] font-semibold transition-colors',
                          action.tone,
                        )}
                      >
                        <Icon className="size-4" />
                        {action.label}
                      </a>
                    );
                  })}
                </div>
                {chatEnabled && (
                  <form onSubmit={submitDraft} className="mt-2.5 flex items-center gap-2">
                    <label htmlFor="ask-ara-dock" className="sr-only">
                      {advisor ? 'Message our team' : 'Ask ARA a question'}
                    </label>
                    <div className="relative min-w-0 flex-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/logo-mark.png"
                        alt="Ask ARA"
                        title="Ask ARA"
                        className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2"
                      />
                      <input
                        id="ask-ara-dock"
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        onFocus={() => (messages.length > 0 || advisor) && setOpen(true)}
                        maxLength={1000}
                        placeholder={advisor ? 'Message Our Team…' : 'Ask ARA Anything…'}
                        autoComplete="off"
                        className="h-11 w-full rounded-full border border-line bg-canvas pl-10 pr-4 text-sm text-text outline-none placeholder:text-faint focus:border-navy"
                      />
                    </div>
                    <button
                      type="submit"
                      aria-label="Ask"
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-600"
                    >
                      <ArrowUp className="size-5" />
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Mobile: bottom action bar. The spacer keeps the footer from hiding behind it. */}
      <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-ink sm:hidden" />
      {!open && (
        <nav
          aria-label="Contact"
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden"
        >
          <a
            href={line.phoneHref}
            className="flex h-16 flex-col items-center justify-center gap-1 text-[12px] font-semibold text-text"
          >
            <Phone className="size-5" />
            Call
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-16 flex-col items-center justify-center gap-1 text-[12px] font-semibold text-[#128C4B]"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          {chatEnabled ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={unread ? 'Ask ARA: new reply from our team' : undefined}
              className="flex h-16 flex-col items-center justify-center gap-1 bg-ink text-[12px] font-semibold text-white"
            >
              <span className="relative">
                <AraMark className="size-7" />
                {unread && <UnreadDot className="-right-1 -top-1 ring-ink" />}
              </span>
              Ask ARA
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="flex h-16 flex-col items-center justify-center gap-1 bg-brand text-[12px] font-semibold text-white"
            >
              <Send className="size-5" />
              Enquire
            </button>
          )}
        </nav>
      )}
    </>
  );
}
