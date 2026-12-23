import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { navigation, isGroup, footerMoreLabel } from '@/content/navigation';
import { site } from '@/content/site';
import { Container } from '@/components/ui/Section';

/** The About Us column: the page, its two parts, then the other company pages. */
const aboutLinks = [
  { label: 'About ARA Solutions', href: '/about-us/' },
  { label: 'Our Approach', href: '/about-us/#our-approach' },
  { label: 'Case Studies', href: '/about-us/#case-studies' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy Policy', href: '/privacy/' },
];

/** Social profiles, in this order; each shows only once site.social has its URL. */
const socialProfiles = [
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'youtube', label: 'YouTube', Icon: YouTubeIcon },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const socials = socialProfiles
    .map((profile) => ({ ...profile, href: site.social[profile.key] }))
    .filter((profile) => profile.href);
  // A menu with categories (Training) lists its categories here, not every course in them. Each menu ends with
  // "View More" to its full list; screen readers and search engines also get the column's name (`context`).
  const columns: { title: string; links: { label: string; href: string; context?: string }[] }[] = [
    ...navigation.filter(isGroup).map((group) => ({
      title: group.label,
      links: [
        ...(group.categories?.map(({ label, href }) => ({ label, href })) ?? group.items),
        ...(group.footer ? [{ label: footerMoreLabel, href: group.footer.href, context: group.label }] : []),
      ],
    })),
    { title: 'About Us', links: aboutLinks },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src="/logo-white.png"
              alt="ARA Solutions"
              title="ARA Solutions"
              width={1200}
              height={164}
              className="h-8 w-auto"
            />
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">
              IT Staffing, Recruitment and Workforce Solutions, and Career-Focused Training and Placement,
              from Hyderabad for Clients in India and Abroad.
            </p>
            <ul className="mt-8 space-y-3 text-[15px] text-white/75">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 hover:text-white">
                  <Phone aria-hidden className="size-4 text-brand-300" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-center gap-3 hover:text-white">
                  <Mail aria-hidden className="size-4 text-brand-300" /> {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white"
                >
                  <MapPin aria-hidden className="size-4 text-brand-300" /> {site.address.city},{' '}
                  {site.address.region}
                </a>
              </li>
            </ul>
            {socials.length > 0 && (
              <ul className="mt-8 flex gap-3">
                {socials.map(({ key, label, href, Icon }) => (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`ARA Solutions on ${label}`}
                      className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="size-5" />
                      <span className="sr-only">ARA Solutions on {label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/60">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-[15px] text-white/75 hover:text-white">
                        {link.label}
                        {link.context && <span className="sr-only"> {link.context}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {year} ARA Solutions. All Rights Reserved.</p>
            <p className="text-[12px] text-white/55">
              Salesforce, ServiceNow and Workday Are Trademarks of Their Respective Owners. ARA Solutions Is
              an Independent Training Provider.
            </p>
          </div>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em]">{site.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}

/* Brand marks, drawn in the current text colour (the icon library has no brand icons). */

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" className={className}>
      <path d="M7.5 1.5h9a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6h-9a6 6 0 0 1-6-6v-9a6 6 0 0 1 6-6ZM7.5 3.6h9a3.9 3.9 0 0 1 3.9 3.9v9a3.9 3.9 0 0 1-3.9 3.9h-9a3.9 3.9 0 0 1-3.9-3.9v-9a3.9 3.9 0 0 1 3.9-3.9ZM12 6.9a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 1 1 0-10.2ZM12 8.9a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 1 1 0-6.2ZM17.6 5.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 1 1 0-2.6Z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" className={className}>
      <path d="M5 4.5h14a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4ZM10 8.75v6.5L15.5 12Z" />
    </svg>
  );
}
