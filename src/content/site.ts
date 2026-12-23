/**
 * Company facts used across the site. Everything here is genuine ARA Solutions information
 * taken from the existing company website. Update it here and every page follows.
 */
export const site = {
  name: 'ARA Solutions',
  /** Registered company name, as on the Google Business Profile. */
  legalName: 'ARA Solutions Pvt Ltd',
  tagline: 'IT Always The Right Choice',
  /**
   * The client's own description of ARA ("about ARA", 2 Dec 2026): the home hero's line under the headline,
   * the default page description, and Google's company data.
   */
  description:
    'ARA Solutions Connects Growing Businesses with the Right Talent and Helps Aspiring Professionals Build in-Demand Technology Skills. Our Hands-on Training Covers ServiceNow, Salesforce, Workday, AI and Data, Full Stack Development and Cybersecurity, with Real Projects, Exam Preparation, Resume Support, Mock Interviews and Placement Assistance.',
  url: 'https://arasolutions.in',
  /** The one phone and WhatsApp number for the whole site (client, 26 Nov 2026: one number site-wide). */
  phone: '+91 90100 09225',
  phoneHref: 'tel:+919010009225',
  email: 'info@arasolutions.in',
  emailHref: 'mailto:info@arasolutions.in',
  /** WhatsApp number, international format, digits only. */
  whatsapp: '919010009225',
  /**
   * Training & Placement line: the same number as the main line for now (client, 26 Nov 2026). It had its own
   * number (the one ending 9226); set it here again if the client brings a separate training line back.
   */
  training: {
    phone: '+91 90100 09225',
    phoneHref: 'tel:+919010009225',
    whatsapp: '919010009225',
  },
  address: {
    city: 'Hyderabad',
    region: 'Telangana',
    country: 'India',
  },
  /** ARA's own Google Business Profile (address, directions, reviews). */
  mapsUrl: 'https://share.google/iQ8UV8bwBoq7RLrGt',
  /** Google Tag Manager container, set up by the SEO team. It only runs on the live site (see TagManager). */
  gtmId: 'GTM-NHXQT349',
  /**
   * Social profiles (client, 3 Dec 2026): icons in the footer and Google's company data (sameAs).
   * Icons only render for entries with a URL.
   */
  social: {
    linkedin: 'https://www.linkedin.com/company/ara-solutions-ind/',
    instagram: 'https://www.instagram.com/arasolutions_/',
    youtube: '',
  },
} as const;

/**
 * Headline numbers: years from the client (the founders' 3 decades in the IT industry, Dec 2026, up from 2 in Nov; ARA itself was
 * founded in 2022, so the label says whose experience it is), placements from ARA's
 * original website, screened profiles and shortlist time from ARA's pitch deck.
 */
export type Stat = {
  value: number;
  suffix: string;
  label: string;
  /** Words shown in place of the counting number. */
  text?: string;
};

export const stats: readonly Stat[] = [
  { value: 30, suffix: '+', text: '3 Decades', label: "Our Founders' IT Experience" },
  { value: 10000, suffix: '+', label: 'Screened Talent Profiles' },
  { value: 1000, suffix: '+', label: 'Professionals Placed' },
  { value: 48, suffix: ' Hrs', label: 'To a Targeted Shortlist' },
];

/**
 * The homepage hero's strip: staffing figures and training points side by side, with "3 Decades" shared by both
 * between them (heroSharedStat, from the client's sketch of 22 Dec 2026). The training side has no figures from
 * the client yet, so it names what every program includes (claims the site already makes).
 * "1,000+ Professionals Placed" waits until the client says whether it counts staffing or training placements.
 */
export type StatGroup = { key: 'staffing' | 'training'; title: string; stats: readonly Stat[] };

export const heroStatGroups: readonly StatGroup[] = [
  {
    key: 'staffing',
    title: 'Staffing',
    stats: [
      { value: 10000, suffix: '+', label: 'Screened Talent Profiles' },
      { value: 48, suffix: ' Hrs', label: 'To a Targeted Shortlist' },
    ],
  },
  {
    key: 'training',
    title: 'Training & Placement',
    stats: [
      // A non-breaking hyphen (‑), so a narrow screen never splits it as "In-" / "Class".
      { value: 0, suffix: '', text: 'Live Classes', label: 'Online or In‑Class in Hyderabad' },
      { value: 0, suffix: '', text: 'Real Projects', label: 'Hands-on in Every Program' },
      { value: 0, suffix: '', text: 'Placement', label: 'Assistance and Mock Interviews' },
    ],
  },
];

/** Shared by staffing and training: shown between the two boxes in the hero's strip. */
export const heroSharedStat: Stat = {
  value: 30,
  suffix: '+',
  text: '3 Decades',
  label: "Our Founders' IT Experience",
};

/** A phone line: the number as shown, its tel: link and its WhatsApp number. */
export type ContactLine = { phone: string; phoneHref: string; whatsapp: string };

export const staffingLine: ContactLine = {
  phone: site.phone,
  phoneHref: site.phoneHref,
  whatsapp: site.whatsapp,
};
export const trainingLine: ContactLine = site.training;

/** The line for a page: the training line inside Training & Placement, the main (staffing) line everywhere else. */
export const lineFor = (pathname?: string | null): ContactLine =>
  pathname?.startsWith('/training-placement') ? trainingLine : staffingLine;

/** A WhatsApp chat link with a prepared message (the main line unless another number is given). */
export const whatsappLink = (message: string, number: string = site.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
