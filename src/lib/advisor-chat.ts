/**
 * Ask ARA's "Talk to an Advisor" step (browser and server). The visitor leaves a name, phone and, if they like,
 * an email, says how the team should reply and whether they want course updates. The website's server turns that
 * into a CRM lead with a website chat in the CRM Inbox (lib/crm, app/api/chat/advisor). The team then replies in
 * this same chat box, or by phone, WhatsApp or email as the visitor chose.
 *
 * The CRM takes these choices in Edify's format (version 1, disclosure "website-channel-preferences-20261008-v1"):
 * reply channels from web, calls, email and whatsapp, and marketing permission by email and WhatsApp.
 */

export const DISCLOSURE_VERSION = 'website-channel-preferences-20261008-v1';

/** The chat's first message when the visitor asked the team before asking Ask ARA anything. */
export const ADVISOR_OPENING = "I'd Like to Talk to an Advisor.";

export type ReplyChannel = 'web' | 'calls' | 'whatsapp' | 'email';

export const REPLY_CHANNELS: readonly { value: ReplyChannel; label: string }[] = [
  { value: 'web', label: 'Here in This Chat' },
  { value: 'calls', label: 'Phone Call' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'Email' },
];

/** What the visitor fills in. */
export type AdvisorForm = {
  name: string;
  phone: string;
  email: string;
  replyChannels: ReplyChannel[];
  updatesByEmail: boolean;
  updatesByWhatsapp: boolean;
  /** Honeypot: real visitors never fill this in. */
  company?: string;
};

/** The form plus what the chat adds: the visitor's latest question, Ask ARA's answer and the page. */
export type AdvisorRequest = AdvisorForm & { question: string; answer: string; page: string };

export type AdvisorErrors = Partial<Record<'name' | 'phone' | 'email' | 'replyChannels', string>>;

/** A message in the chat with the team, as the browser shows it. */
export type TeamMessage = { id: string; from: 'visitor' | 'team'; body: string; sentAt: string };

const line = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';
const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Normalises and checks a request. Returns cleaned data or field errors. */
export function validateAdvisorRequest(raw: Record<string, unknown>): {
  data?: AdvisorRequest;
  errors?: AdvisorErrors;
} {
  const channels = Array.isArray(raw.replyChannels) ? raw.replyChannels : [];
  const data: AdvisorRequest = {
    name: line(raw.name, 80),
    phone: line(raw.phone, 20),
    email: line(raw.email, 120).toLowerCase(),
    replyChannels: REPLY_CHANNELS.map((item) => item.value).filter((value) => channels.includes(value)),
    updatesByEmail: raw.updatesByEmail === true,
    updatesByWhatsapp: raw.updatesByWhatsapp === true,
    company: line(raw.company, 200),
    question: text(raw.question, 2000),
    answer: text(raw.answer, 2000),
    page: typeof raw.page === 'string' && raw.page.startsWith('/') ? raw.page.slice(0, 300) : '/',
  };
  const errors: AdvisorErrors = {};
  if (data.name.length < 2) errors.name = 'Please Enter Your Name.';
  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) errors.phone = 'Please Enter a Valid Phone Number.';
  if (data.email && !EMAIL_PATTERN.test(data.email)) errors.email = 'Please Enter a Valid Email Address.';
  else if (!data.email && (data.replyChannels.includes('email') || data.updatesByEmail))
    errors.email = 'Add Your Email, or Untick Email.';
  if (data.replyChannels.length === 0) errors.replyChannels = 'Choose How We Should Reply.';
  return Object.keys(errors).length ? { errors } : { data };
}

/** Indian mobile numbers (with or without +91 or 0) in what the visitor typed, as 10 digits. */
export function mobileIn(value: string): string {
  for (const [match] of value.matchAll(/\+?\d[\d\s-]{8,16}\d/g)) {
    let digits = match.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (/^[6-9]\d{9}$/.test(digits)) return digits;
  }
  return '';
}
