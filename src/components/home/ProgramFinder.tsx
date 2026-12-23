'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { getProgram, type ProgramSlug } from '@/content/programs';
import { accent } from '@/lib/accent';
import { cn } from '@/lib/cn';
import { Container, SectionHeading, sectionSpace, type SectionSpace } from '@/components/ui/Section';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

type Answers = { who?: string; goal?: string; code?: string };

const QUESTIONS = [
  {
    key: 'who',
    question: 'Which Best Describes You?',
    options: [
      { value: 'fresher', label: 'Student or Fresher' },
      { value: 'it', label: 'Working in IT or Software' },
      { value: 'nontech', label: 'Professional from a Non-Tech Role' },
      { value: 'platform', label: 'Already Working with Salesforce or ServiceNow' },
    ],
  },
  {
    key: 'goal',
    question: 'What Sounds Most Exciting to You?',
    options: [
      { value: 'crm', label: 'Building Business Apps and Automating Sales or Service on a CRM' },
      { value: 'itsm', label: 'Running IT Services and Workflows for Large Companies' },
      { value: 'ai', label: 'Building Applications Powered by AI and Machine Learning' },
      { value: 'agents', label: 'Creating AI Agents That Complete Tasks on Their Own' },
      { value: 'security', label: 'Protecting Systems and Data from Cyber Threats' },
      { value: 'web', label: 'Building Complete Web Applications' },
    ],
  },
  {
    key: 'code',
    question: 'How Comfortable Are You with Coding?',
    options: [
      { value: 'new', label: 'New to Coding' },
      { value: 'some', label: 'I Know the Basics' },
      { value: 'yes', label: 'I Code Regularly' },
    ],
  },
] as const;

function recommend({ who, goal, code }: Answers): { slug: ProgramSlug; reason: string } {
  switch (goal) {
    case 'crm':
      return {
        slug: 'salesforce',
        reason:
          who === 'platform'
            ? 'You Already Know Enterprise Platforms. This Program Adds Salesforce Development and Agentforce AI, the Skills Teams Are Hiring for Now.'
            : 'Salesforce Starts with No-Code Administration and Builds up to Development and Agentforce AI.',
      };
    case 'itsm':
      return {
        slug: 'servicenow',
        reason:
          'ServiceNow Runs IT and Service Workflows at Large Enterprises. You Start with Administration and ITSM and Prepare for the CSA Certification.',
      };
    case 'security':
      return {
        slug: 'cybersecurity',
        reason:
          'Security Roles Are Among the Hardest to Fill. This Program Covers SOC Monitoring, Cloud and Identity Security, and Incident Response.',
      };
    case 'web':
      return {
        slug: 'full-stack-ai',
        reason:
          'You Will Build Complete Web Apps with React, Node.js and Databases, and Learn to Add AI Features and Code Faster with AI Tools.',
      };
    case 'agents':
      return code !== 'new'
        ? {
            slug: 'agentic-ai',
            reason:
              'You Can Already Code, so You Can Go Straight to Engineering AI Agents That Plan, Use Tools and Work Together.',
          }
        : {
            slug: 'ai-ml',
            reason:
              'Agents Need a Solid AI Foundation First. Start with Python, Machine Learning and LLMs, Then Move on to Agentic AI.',
          };
    default:
      return {
        slug: 'ai-ml',
        reason:
          'This Program Takes You from Python and Machine Learning to Building and Deploying Real Generative AI Applications.',
      };
  }
}

/** Three-question quiz that recommends a program and leads into an advisor call. */
export function ProgramFinder({
  spacing = 'normal',
}: {
  /** Space above and below: less on a side where another light section meets it (see sectionSpace). */
  spacing?: SectionSpace;
}) {
  const { open } = useEnquiry();
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const finished = step >= QUESTIONS.length;
  const result = finished ? recommend(answers) : null;
  const program = result ? getProgram(result.slug) : null;

  const choose = (key: keyof Answers, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    setStep((current) => current + 1);
  };
  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section id="finder" className={sectionSpace(spacing)}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="Program finder"
            title={
              <>
                Not Sure Where to Start? <em>Answer Three Questions.</em>
              </>
            }
            intro="Get a Quick Recommendation in Under a Minute. Then Talk It Through with an Advisor, Who Knows the Batches, Schedules and Fees."
          />

          <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-line bg-paper p-6 shadow-soft sm:p-10">
            <div className="flex items-center gap-2" aria-hidden>
              {QUESTIONS.map((question, index) => (
                <span
                  key={question.key}
                  className={cn(
                    'h-1 flex-1 rounded-full transition-colors duration-500',
                    index < step ? 'bg-brand' : 'bg-line',
                  )}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {!finished ? (
                <motion.fieldset
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                  className="mt-8"
                >
                  <legend className="font-mono text-[12px] uppercase tracking-[0.18em] text-faint">
                    Question {step + 1} of {QUESTIONS.length}
                  </legend>
                  <p className="mt-3 text-2xl font-semibold tracking-tight">{QUESTIONS[step].question}</p>
                  <div className="mt-6 grid gap-2.5">
                    {QUESTIONS[step].options.map((option) => {
                      const selected = answers[QUESTIONS[step].key] === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => choose(QUESTIONS[step].key, option.value)}
                          aria-pressed={selected}
                          className={cn(
                            'flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-[15px] transition-all',
                            selected
                              ? 'border-brand bg-brand/[0.04]'
                              : 'border-line hover:border-text/25 hover:bg-canvas',
                          )}
                        >
                          {option.label}
                          <span aria-hidden className="text-faint">
                            →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((current) => current - 1)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted hover:text-text"
                    >
                      <ArrowLeft aria-hidden className="size-4" /> Back
                    </button>
                  )}
                </motion.fieldset>
              ) : (
                program &&
                result && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-8"
                    aria-live="polite"
                  >
                    <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.18em] text-brand">
                      <Sparkles aria-hidden className="size-4" /> Our Suggestion for You
                    </p>
                    <div
                      className={cn(
                        'mt-4 rounded-2xl p-6 ring-1',
                        accent[program.accent].soft,
                        accent[program.accent].ring,
                      )}
                    >
                      <p className="text-2xl font-semibold tracking-tight text-text">{program.name}</p>
                      <p className="mt-2 leading-relaxed text-muted">{result.reason}</p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          open({
                            interest: program.slug,
                            title: `Talk to an Advisor About ${program.shortName}`,
                          })
                        }
                        className="inline-flex h-12 items-center rounded-full bg-brand px-6 font-medium text-white hover:bg-brand-600"
                      >
                        Talk to an Advisor
                      </button>
                      <Link
                        href={`/training-placement/${program.slug}/`}
                        className="inline-flex h-12 items-center rounded-full border border-line px-6 font-medium hover:border-text/30"
                      >
                        View the Program
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-text"
                    >
                      <RotateCcw aria-hidden className="size-4" /> Start Again
                    </button>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
