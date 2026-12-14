'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getProgram } from '@/content/programs';
import { getService } from '@/content/services';
import { countSecond, enquirySent, nextNudgeAt } from '@/lib/visit-memory';
import { useEnquiry, type OpenOptions } from './EnquiryProvider';

/**
 * Opens the enquiry form after 30 seconds on the site (time with the tab in front, counted across pages).
 * If the visitor closes it, it comes back after 2 more minutes; once they send an enquiry (here or in any form
 * on the site) it never shows again. Timings are in lib/visit-memory. It never appears on the contact, careers
 * and privacy pages, over another dialog or the chat, or while the visitor is typing in a form (it waits).
 * It also waits until the visitor has scrolled, tapped, clicked or pressed a key on the current page, so it never
 * opens by itself while a page is loading: it had popped up in the middle of speed tests (14 Dec 2026). A click on
 * a link starts that wait again, so it never opens while the next page is on its way.
 */
const SKIP_PAGES = ['/contact/', '/careers/', '/privacy/'];

/** What the pop-up is about depends on the page (its name for screen readers, and the course or service sent). */
function optionsFor(pathname: string): OpenOptions {
  const [, section, slug] = pathname.split('/');
  if (section === 'training-placement') {
    const program = slug ? getProgram(slug) : undefined;
    return program
      ? {
          title: `Questions About the ${program.shortName} Course?`,
          interest: program.slug,
        }
      : {
          title: 'Need Help Choosing a Course?',
        };
  }
  if (section === 'services') {
    return {
      title: 'Hiring? Tell Us What You Need',
      interest: (slug && getService(slug)?.slug) || undefined,
    };
  }
  return {
    title: 'Can We Help?',
  };
}

const typing = () => {
  const el = document.activeElement;
  return el instanceof HTMLElement && (el.matches('input, textarea, select') || el.isContentEditable);
};
const dialogOpen = () => Boolean(document.querySelector('dialog[open], [role="dialog"]'));

/**
 * What counts as the visitor using the page. Only events a person causes: a plain scroll event also fires when
 * the browser restores the scroll position or the site scrolls by itself.
 */
const ENGAGE_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
/** The form opens this long after the visitor first uses a page, not at the very moment they scroll or tap. */
const AFTER_ENGAGE_MS = 2000;

export function EnquiryNudge() {
  const { open } = useEnquiry();
  const pathname = usePathname() ?? '/';
  const path = useRef(pathname);
  path.current = pathname.endsWith('/') ? pathname : `${pathname}/`;
  /**
   * When the visitor first scrolled, tapped, clicked or pressed a key on the current page (0: not yet, or they have
   * just clicked a link).
   */
  const engagedAt = useRef(0);

  // Every page starts again: the form waits until the visitor uses the new page.
  useEffect(() => {
    engagedAt.current = 0;
  }, [pathname]);

  useEffect(() => {
    const engage = () => {
      if (!engagedAt.current) engagedAt.current = Date.now();
    };
    // A click on a link usually leaves the page, and on a slow connection the next page can take a few seconds to
    // arrive: the wait starts again, so the form never opens in between.
    const followLink = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href]')) engagedAt.current = 0;
    };
    ENGAGE_EVENTS.forEach((type) => window.addEventListener(type, engage, { capture: true, passive: true }));
    window.addEventListener('click', followLink, { capture: true });
    return () => {
      ENGAGE_EVENTS.forEach((type) => window.removeEventListener(type, engage, { capture: true }));
      window.removeEventListener('click', followLink, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (enquirySent()) return undefined;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const seconds = countSecond();
      if (seconds === null || enquirySent()) return window.clearInterval(timer);
      if (seconds < nextNudgeAt()) return;
      // Try again next second.
      const used = engagedAt.current > 0 && Date.now() - engagedAt.current >= AFTER_ENGAGE_MS;
      if (!used || SKIP_PAGES.includes(path.current) || dialogOpen() || typing()) return;
      open(optionsFor(path.current));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [open]);

  return null;
}
