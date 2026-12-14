'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { Pause, Play, Quote } from 'lucide-react';
import type { Testimonial } from '@/content/testimonials';
import { alumniCompanies } from '@/content/home';
import { cn } from '@/lib/cn';
import { Container } from '@/components/ui/Section';

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');
}

function Avatar({ item, size, dark }: { item: Testimonial; size: 'sm' | 'lg'; dark?: boolean }) {
  const box = size === 'lg' ? 'size-12' : 'size-8';
  return item.photo ? (
    <Image
      src={item.photo}
      alt={item.name}
      title={item.name}
      width={96}
      height={96}
      className={cn(
        box,
        'shrink-0 rounded-full object-cover object-top ring-2',
        dark ? 'ring-white/40' : 'ring-line',
      )}
    />
  ) : (
    <span
      aria-hidden
      className={cn(
        box,
        'grid shrink-0 place-items-center rounded-full font-semibold',
        size === 'lg' ? 'text-[15px]' : 'text-[11.5px]',
        dark ? 'bg-white/15 text-white' : 'bg-ink text-white',
      )}
    >
      {initials(item.name)}
    </span>
  );
}

function Who({
  item,
  dark,
  large,
  noCompany,
}: {
  item: Testimonial;
  dark?: boolean;
  large?: boolean;
  /** The small cards show the company's logo at the top instead. */
  noCompany?: boolean;
}) {
  return (
    <figcaption className="flex items-center gap-2.5">
      <Avatar item={item} size={large ? 'lg' : 'sm'} dark={dark} />
      <div className="min-w-0 leading-tight">
        <p className={cn('truncate font-semibold', large ? 'text-[16px]' : 'text-[13.5px]')}>{item.name}</p>
        <p
          className={cn(
            'mt-0.5 truncate font-medium',
            large ? 'text-[13.5px]' : 'text-[12px]',
            dark ? 'text-brand-300' : 'text-brand-600',
          )}
        >
          {item.role}
        </p>
        {item.company && !noCompany && <Company name={item.company} dark={dark} />}
      </div>
    </figcaption>
  );
}

/** Company logos: the alumni strip's files, DXC from the clients' logos, and the ones added for the stories. */
const LOGOS: Record<string, { src: string; size: 'sm' | 'md' | 'lg' }> = {
  ...Object.fromEntries(
    alumniCompanies.map((company) => [
      company.name,
      { src: `/logos/alumni/${company.logo}.svg`, size: company.size },
    ]),
  ),
  TCS: { src: '/logos/alumni/tcs.svg', size: 'lg' },
  'DXC Technology': { src: '/logos/clients/dxc.svg', size: 'md' },
  // Added for the student stories (3 Dec 2026), from Wikimedia Commons: public domain, except Birlasoft, UST and
  // Mphasis (CC BY-SA 4.0).
  'Persistent Systems': { src: '/logos/alumni/persistent.svg', size: 'sm' },
  'EPAM Systems': { src: '/logos/alumni/epam.png', size: 'md' },
  Zoho: { src: '/logos/alumni/zoho.svg', size: 'lg' },
  Virtusa: { src: '/logos/alumni/virtusa.svg', size: 'sm' },
  'Fractal Analytics': { src: '/logos/alumni/fractal.png', size: 'sm' },
  Hexaware: { src: '/logos/alumni/hexaware.svg', size: 'sm' },
  PwC: { src: '/logos/alumni/pwc.svg', size: 'lg' },
  'NTT DATA': { src: '/logos/alumni/nttdata.svg', size: 'sm' },
  CGI: { src: '/logos/alumni/cgi.svg', size: 'md' },
  Mphasis: { src: '/logos/alumni/mphasis.png', size: 'lg' },
  UST: { src: '/logos/alumni/ust.svg', size: 'md' },
  Birlasoft: { src: '/logos/alumni/birlasoft.svg', size: 'sm' },
};
const LOGO_HEIGHT = { sm: 'h-[18px]', md: 'h-[22px]', lg: 'h-7' } as const;

/** Where the student works: the company's logo when the site has one (on a white chip on the dark card), else its name. */
function Company({ name, dark, top }: { name: string; dark?: boolean; top?: boolean }) {
  const logo = LOGOS[name];
  if (!logo)
    return (
      <p
        className={cn(
          'truncate',
          top ? 'text-[12.5px] font-semibold text-text/70' : 'mt-0.5',
          !top && (dark ? 'text-[13.5px] text-white/65' : 'text-[12px] text-muted'),
        )}
      >
        {name}
      </p>
    );
  return (
    <span
      className={cn(
        'flex',
        !top && 'mt-1.5',
        top && 'justify-end',
        dark && 'w-fit rounded-md bg-white px-2 py-1',
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small logo files */}
      <img
        src={logo.src}
        alt={name}
        title={name}
        loading="lazy"
        className={cn(
          LOGO_HEIGHT[logo.size],
          'w-auto max-w-[120px] object-contain',
          top ? 'object-right' : 'object-left',
        )}
      />
    </span>
  );
}

/**
 * One small white story card (client's pick, 3 Dec 2026): a red bar across the top, the company logo top-right, a big
 * faint quote mark behind the text. The quote is cut at four lines .
 */
function StoryCard({
  item,
  index = 0,
  className,
}: {
  item: Testimonial;
  index?: number;
  className?: string;
}) {
  return (
    <figure
      style={{ '--i': index } as CSSProperties}
      className={cn(
        'story-card group/story relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper p-4 pt-5 shadow-soft transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_36px_-18px_rgb(13_17_80/0.35)]',
        className,
      )}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand to-brand-300" />
      <Quote
        aria-hidden
        className="pointer-events-none absolute -right-2 top-12 size-24 rotate-180 fill-current text-brand/[0.06]"
      />
      <div className="relative flex min-h-8 items-center justify-between gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand transition-colors duration-300 group-hover/story:bg-brand group-hover/story:text-white">
          <Quote aria-hidden className="size-3.5 fill-current" />
        </span>
        {item.company && <Company name={item.company} top />}
      </div>
      <blockquote className="relative mt-3 flex-1 text-[13.5px] leading-relaxed text-text/85">
        <p className="line-clamp-4">{item.quote}</p>
      </blockquote>
      <div className="relative mt-3 border-t border-line pt-3">
        <Who item={item} noCompany />
      </div>
    </figure>
  );
}

/** Repeats the stories until a row is long enough to fill a wide screen without a gap in the loop. */
function fill(items: Testimonial[], min = 8) {
  const out = [...items];
  while (out.length < min) out.push(...items);
  return out;
}

/**
 * The stories as two rows of small cards scrolling in opposite directions. They keep moving under the cursor;
 * keyboard focus or the Pause button stops them. With reduced motion nothing moves and the rows swipe instead.
 * `single` keeps every story in one row (the course pages, under the alumni logos).
 */
export function StoriesBoard({ items, single }: { items: Testimonial[]; single?: boolean }) {
  const [paused, setPaused] = useState(false);
  const rows =
    items.length > 4 && !single
      ? [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)]
      : [items];

  return (
    <>
      <Container>
        {items.length > 0 && (
          <div className={cn('flex justify-end', single ? 'mt-6' : 'mt-10')}>
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="stories-pause inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-[13.5px] font-semibold transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {paused ? (
                <Play aria-hidden className="size-3.5" />
              ) : (
                <Pause aria-hidden className="size-3.5" />
              )}
              {paused ? 'Play' : 'Pause'}
            </button>
          </div>
        )}
      </Container>

      {items.length > 0 && (
        // overflow-x-clip: the rows slide in from 14% off to the side; clipping here keeps them from making the
        // page wider than the screen (it let the page slide sideways on phones).
        <div
          className="mt-2 grid overflow-x-clip"
          data-paused={paused || undefined}
          aria-label="Student Stories"
        >
          {rows.map((row, r) => {
            const set = fill(row);
            return (
              <div key={r} className={cn('stories-row py-7', r % 2 === 1 && 'stories-row-rev')}>
                <div className="stories-track" style={{ '--dur': `${set.length * 4.5}s` } as CSSProperties}>
                  {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy === 1 || undefined} className="stories-set">
                      {set.map((item, index) => (
                        <li key={index} className="w-[236px] shrink-0 sm:w-[252px]">
                          <StoryCard item={item} index={index + r * 2} className="h-full" />
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
