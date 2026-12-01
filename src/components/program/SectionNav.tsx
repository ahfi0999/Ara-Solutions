'use client';

import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { cn } from '@/lib/cn';

/**
 * Sticky in-page navigation that highlights the section currently in view. The dark highlight slides from one
 * link to the next, and on a phone the row scrolls sideways to keep the current link in sight.
 */
export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [sections]);

  // Keep the current link in sight when the row is wider than the screen (moves the row only, never the page).
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [active]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-18 z-30 border-b border-line bg-canvas/85 backdrop-blur-xl transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [[data-header-hidden]_&]:top-0"
    >
      <MotionConfig reducedMotion="user">
        <ul
          ref={listRef}
          className="relative mx-auto flex max-w-page gap-1 overflow-x-auto px-5 py-2.5 [scrollbar-width:none] sm:px-8"
        >
          {sections.map((section) => {
            const current = active === section.id;
            return (
              <li key={section.id} className="relative shrink-0">
                {current && (
                  <motion.span
                    layoutId="section-nav-highlight"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <a
                  href={`#${section.id}`}
                  aria-current={current ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-full px-4 py-1.5 text-sm transition-colors duration-300',
                    current ? 'text-white' : 'text-muted hover:bg-paper hover:text-text',
                  )}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </MotionConfig>
    </nav>
  );
}
