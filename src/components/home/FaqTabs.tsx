'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { hiringFaqs, trainingFaqs } from '@/content/home';
import { cn } from '@/lib/cn';
import { Container, SectionHeading, sectionSpace } from '@/components/ui/Section';
import { FaqClassroom } from '@/components/home/FaqClassroom';

const TABS = [
  { key: 'hiring', label: 'Hiring', items: hiringFaqs, scene: 'pinboard' },
  { key: 'training', label: 'Training', items: trainingFaqs, scene: 'chalkboard' },
] as const;

/**
 * FAQ with one tab per audience. Hiring questions are answered on a recruiter's pinboard, training questions
 * on the classroom chalkboard; switching tabs swings the board round like a revolving wall panel. Both
 * panels are always in the page (the closed tab is only hidden), because the home page's FAQ schema for
 * Google lists every question.
 */
export function FaqTabs() {
  const [tab, setTab] = useState<(typeof TABS)[number]['key']>('hiring');
  const [flips, setFlips] = useState(0);
  const choose = (key: (typeof TABS)[number]['key']) => {
    if (key === tab) return;
    setTab(key);
    setFlips((count) => count + 1);
  };
  return (
    <section id="faq" className={sectionSpace('home')}>
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title={
              <>
                Questions, <em>Answered.</em>
              </>
            }
            intro="Can't Find What You're Looking for? Call or WhatsApp Us and We'll Help."
          />
          <div
            role="tablist"
            aria-label="Questions about"
            className="inline-flex shrink-0 self-start rounded-full border border-line bg-paper p-1 shadow-soft lg:self-auto"
          >
            {TABS.map((t) => (
              <button
                key={t.key}
                id={`faq-tab-${t.key}`}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                aria-controls={`faq-panel-${t.key}`}
                onClick={() => choose(t.key)}
                className={cn(
                  'relative rounded-full px-5 py-2 text-[15px] font-medium transition-colors',
                  tab === t.key ? 'text-white' : 'text-muted hover:text-ink',
                )}
              >
                {tab === t.key && (
                  <motion.span
                    layoutId="faq-tab"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12">
          {TABS.map((t) => (
            <motion.div
              key={t.key}
              id={`faq-panel-${t.key}`}
              role="tabpanel"
              aria-labelledby={`faq-tab-${t.key}`}
              hidden={tab !== t.key}
              initial={false}
              animate={tab === t.key ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <FaqClassroom items={t.items} scene={t.scene} flip={tab === t.key ? flips : 0} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
