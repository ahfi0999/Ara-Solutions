import Link from 'next/link';
import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Clock3,
  Code2,
  FlaskConical,
  Layers,
  MapPin,
  MessageCircle,
  Plus,
  Wallet,
} from 'lucide-react';
import type { Program } from '@/content/programs';
import { trainingLine, whatsappLink } from '@/content/site';
import { accent } from '@/lib/accent';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { Spotlight } from '@/components/motion/primitives';
import { BlockHeading, Item, ModuleRail, PathTrack, RailDot } from '@/components/program/CourseMotion';
import { LinkedText } from '@/components/ui/LinkedText';
import { EnquiryButton } from '@/components/enquiry/EnquiryProvider';
import { CardButton } from '@/components/ui/CardButton';

function Block({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-36 border-t border-line pt-12 first:border-t-0 first:pt-0"
    >
      <BlockHeading id={id} eyebrow={eyebrow} title={title} />
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** "Program at a glance": facts plus the main calls to action. Sticky on desktop. */
function GlanceCard({ program }: { program: Program }) {
  const ask = 'Ask an Advisor';
  const labs = program.modules.every((module) => module.lab);
  const facts = [
    { icon: Layers, label: 'Format', value: program.details?.mode ?? 'Instructor-Led with Hands-on Labs' },
    ...(labs
      ? [
          {
            icon: BookOpen,
            label: 'Syllabus',
            value: `${program.modules.length} Modules with Hands-on Labs, ${program.projects.length} Projects${program.capstone ? ' + Capstone' : ''}`,
          },
        ]
      : []),
    ...(program.details?.coding ? [{ icon: Code2, label: 'Coding', value: program.details.coding }] : []),
    { icon: Clock3, label: 'Duration & Batches', value: program.details?.duration ?? ask },
    { icon: Wallet, label: 'Fees', value: program.details?.fees ?? ask },
    { icon: BriefcaseBusiness, label: 'Career Support', value: 'Interview Prep + Placement Assistance' },
    ...(program.details?.location ? [{ icon: MapPin, label: 'Where', value: program.details.location }] : []),
  ];
  return (
    // Wider than before, with each fact's icon in a tile (client, 3 Dec 2026). `glance-open` spreads the card out
    // sideways from its centre when the page loads.
    <div className="glance-open border-flow rounded-3xl border border-line bg-paper p-6 shadow-soft sm:p-8">
      <p className="text-xl font-semibold tracking-tight">Program at a Glance</p>
      <dl className="mt-6 space-y-2">
        {facts.map((fact, index) => (
          <Item
            as="div"
            index={index}
            key={fact.label}
            className="group/fact -mx-3 flex items-center gap-4 rounded-2xl px-3 py-2 transition-colors duration-300 hover:bg-canvas"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-canvas transition-[background-color,color,transform] duration-300 group-hover/fact:scale-105 group-hover/fact:bg-brand group-hover/fact:text-white">
              <fact.icon
                aria-hidden
                className="size-5 text-muted transition-colors duration-300 group-hover/fact:text-white"
              />
            </span>
            <div className="min-w-0">
              <dt className="text-[13px] text-muted">{fact.label}</dt>
              <dd className={cn('text-[16px] font-medium leading-snug', fact.value === ask && 'text-brand')}>
                {fact.value}
              </dd>
            </div>
          </Item>
        ))}
      </dl>
      <div className="mt-5 rounded-2xl bg-canvas p-4 text-[13px] leading-relaxed text-muted">
        <span className="font-medium text-text">Prerequisites: </span>
        <LinkedText>{program.prerequisites}</LinkedText>
      </div>
      <div className="mt-6 grid gap-2.5">
        <EnquiryButton
          interest={program.slug}
          title={`Talk to an Advisor About ${program.shortName}`}
          className="w-full"
        >
          Talk to an Advisor
        </EnquiryButton>
        <a
          href={whatsappLink(
            `Hi ARA Solutions, I'm interested in the ${program.name} program. Please share fees and batch details.`,
            trainingLine.whatsapp,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line text-[15px] font-medium text-[#178f45] transition-colors hover:border-[#1faa53]"
        >
          <MessageCircle aria-hidden className="size-4" /> Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}

/** "Is this course right for you?": which course of the track to start with, by background. */
export type CourseChooser = {
  trackName: string;
  trackHref: string;
  rows: { background: string; slug: string; name: string }[];
};

export function ProgramBody({ program, chooser }: { program: Program; chooser?: CourseChooser }) {
  const a = accent[program.accent];
  const about = program.about;
  return (
    <div className="mx-auto grid max-w-page gap-12 px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 lg:grid-cols-[1fr_380px] lg:gap-12 xl:grid-cols-[1fr_420px] xl:gap-16">
      <div className="min-w-0 space-y-12">
        <Block
          id="overview"
          eyebrow="Overview"
          title={about ? `About the ${program.shortName} Course` : 'Who This Program Is For'}
        >
          {about && (
            <>
              <Reveal y={16} className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-text/80">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Reveal>
              {about.why && (
                <>
                  <h3 className="mt-10 text-xl font-semibold tracking-tight">{about.whyTitle}</h3>
                  <ul className="mt-5 grid gap-3.5">
                    {about.why.map((point, index) => (
                      <Item index={index} key={point} className="flex gap-3 text-[15px] leading-relaxed">
                        <span
                          className={cn(
                            'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full',
                            a.soft,
                          )}
                        >
                          <Check aria-hidden className="size-3" strokeWidth={3} />
                        </span>
                        {point}
                      </Item>
                    ))}
                  </ul>
                </>
              )}
              <h3 className="mb-5 mt-12 text-xl font-semibold tracking-tight">Who This Course Is For</h3>
            </>
          )}
          <div className="grid gap-4 sm:grid-cols-3">
            {program.audience.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-paper p-5 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-soft">
                  <span className={cn('block size-2 rounded-full', a.dot)} />
                  <h3 className="mt-4 font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <h3 className="mt-12 text-xl font-semibold tracking-tight">What You&apos;ll Be Able to Do</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {program.outcomes.map((outcome, index) => (
              <Item index={index} key={outcome} className="flex gap-3 text-[15px] leading-relaxed">
                <span
                  className={cn(
                    'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full',
                    a.soft,
                  )}
                >
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {outcome}
              </Item>
            ))}
          </ul>
        </Block>

        <Block
          id="curriculum"
          eyebrow="Curriculum"
          title={
            about
              ? `${program.shortName} Syllabus: ${program.modules.length} Modules`
              : `${program.modules.length} modules, from fundamentals to career-ready`
          }
        >
          <ModuleRail total={program.modules.length}>
            <ol className="space-y-3 pl-9 sm:pl-12">
              {program.modules.map((module, index) => (
                <Item index={index} key={module.title} className="relative">
                  <RailDot />
                  <details
                    className="group rounded-2xl border border-line bg-paper transition-[box-shadow,border-color] duration-300 hover:border-ink/15 open:shadow-soft"
                    open={index === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-5 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                      <span className="font-mono text-sm text-faint">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-semibold tracking-tight">{module.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">{module.summary}</span>
                      </span>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:border-text group-open:bg-text group-open:text-white">
                        <Plus aria-hidden className="size-4" />
                      </span>
                    </summary>
                    <ul className="topics-in flex flex-wrap gap-2 px-5 pb-6 sm:pl-[4.25rem] sm:pr-6">
                      {module.topics.map((topic, topicIndex) => (
                        <li
                          key={topic}
                          style={{ '--i': topicIndex } as React.CSSProperties}
                          className="rounded-full bg-canvas px-3 py-1.5 text-[13px] text-text/80"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                    {module.lab && (
                      <p className="-mt-2 flex gap-2.5 px-5 pb-6 text-[14.5px] leading-relaxed sm:pl-[4.25rem] sm:pr-6">
                        <FlaskConical aria-hidden className={cn('mt-0.5 size-4 shrink-0', a.text)} />
                        <span>
                          <span className="font-semibold">Hands-on Lab: </span>
                          <span className="text-muted">{module.lab}</span>
                        </span>
                      </p>
                    )}
                  </details>
                </Item>
              ))}
            </ol>
          </ModuleRail>
          <Reveal
            y={16}
            className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink p-5 text-white sm:p-6"
          >
            <p className="text-[15px] text-white/80">Want the Full Module-by-Module Syllabus?</p>
            <EnquiryButton
              variant="light"
              interest={program.slug}
              title={`Get the Detailed ${program.shortName} Syllabus`}
            >
              Request the Syllabus
            </EnquiryButton>
          </Reveal>
        </Block>

        <Block id="tools" eyebrow="Tools & technologies" title="Tools You'll Get Hands-On With">
          <ul className="flex flex-wrap gap-2.5">
            {program.tools.map((tool, index) => (
              <Item
                pop
                hover
                index={index}
                key={tool}
                className="rounded-xl border border-line bg-paper px-4 py-2.5 text-[15px] font-medium transition-colors hover:border-ink/25"
              >
                {tool}
              </Item>
            ))}
          </ul>
          {program.skills && (
            <>
              <h3 className="mt-10 text-xl font-semibold tracking-tight">Skills You'll Master</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {program.skills.map((skill, index) => (
                  <Item index={index} key={skill} className="flex gap-3 text-[15px] leading-relaxed">
                    <Check aria-hidden className={cn('mt-1 size-4 shrink-0', a.text)} strokeWidth={3} />
                    {skill}
                  </Item>
                ))}
              </ul>
            </>
          )}
        </Block>

        <Block id="projects" eyebrow="Projects" title="Real-World Projects for Your Portfolio">
          <div className="grid gap-4 md:grid-cols-3">
            {program.projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.06} className="h-full">
                <Spotlight className="h-full rounded-2xl" whileHover={{ y: -4 }}>
                  <article className="flex h-full flex-col rounded-2xl bg-ink p-6 text-white">
                    <span className="font-mono text-[12px] text-white/40">
                      Project {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
                      {project.title}
                    </h3>
                    {project.problem ? (
                      <dl className="mt-3 space-y-3 text-[14.5px] leading-relaxed">
                        {[
                          ['The Problem', project.problem],
                          ['What You Build', project.text],
                          ['Result', project.result],
                        ].map(([label, value]) =>
                          value ? (
                            <div key={label}>
                              <dt className="text-[12px] font-medium uppercase tracking-wide text-white/40">
                                {label}
                              </dt>
                              <dd className="mt-0.5 text-white/70">{value}</dd>
                            </div>
                          ) : null,
                        )}
                      </dl>
                    ) : (
                      <p className="mt-2 text-[14.5px] leading-relaxed text-white/60">{project.text}</p>
                    )}
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                      {project.stack.map((item) => (
                        <li
                          key={item}
                          className={cn(
                            'rounded-md bg-white/[0.07] px-2 py-1 font-mono text-[11px]',
                            a.textOnDark,
                          )}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Spotlight>
              </Reveal>
            ))}
          </div>
          {program.capstone && (
            <Reveal y={16} className="mt-4 rounded-2xl border border-line bg-paper p-6">
              <p className={cn('font-mono text-[12px] uppercase tracking-[0.18em]', a.text)}>
                Capstone Project
              </p>
              <p className="mt-2 text-[15px] leading-relaxed">{program.capstone}</p>
            </Reveal>
          )}
        </Block>

        {program.certifications && (
          <Block id="certifications" eyebrow="Certifications" title="Certifications You'll Be Ready to Take">
            {program.certificationIntro && (
              <p className="mb-6 max-w-3xl text-[15px] leading-relaxed text-muted">
                {program.certificationIntro}
              </p>
            )}
            <ul className="grid gap-3 sm:grid-cols-2">
              {program.certifications.map((cert, index) => (
                <Item
                  hover
                  index={index}
                  key={cert.name}
                  className="flex gap-4 rounded-2xl border border-line bg-paper p-5 transition-[border-color,box-shadow] duration-300 hover:border-ink/15 hover:shadow-soft"
                >
                  <Award aria-hidden className={cn('size-6 shrink-0', a.text)} />
                  <div>
                    <p className="font-semibold tracking-tight">{cert.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      <LinkedText>{cert.note}</LinkedText>
                    </p>
                  </div>
                </Item>
              ))}
            </ul>
            {!program.certificationIntro && (
              <p className="mt-4 text-sm text-faint">
                Certification exams are booked directly with the certifying organisation. Exam fees are not
                included unless an advisor confirms otherwise.
              </p>
            )}
          </Block>
        )}

        <Block
          id="careers"
          eyebrow="Career outcomes"
          title={
            program.careers
              ? `${program.careers.field ?? program.shortName} Careers and Salaries`
              : 'Roles This Program Prepares You For'
          }
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {program.roles.map((role, index) => (
              <Item
                hover
                index={index}
                key={role.title}
                className="rounded-2xl border border-line bg-paper p-5 transition-[border-color,box-shadow] duration-300 hover:border-ink/15 hover:shadow-soft"
              >
                {/* Phones: the level badge sits above the title, so a long title keeps the full width. */}
                <div className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
                  <p className="text-[17px] font-semibold tracking-tight">{role.title}</p>
                  {role.level && (
                    <span className="shrink-0 rounded-full bg-canvas px-2.5 py-1 text-[12px] text-muted">
                      {role.level}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[15px] text-muted">{role.text}</p>
              </Item>
            ))}
          </ul>

          {program.careers && (
            <>
              <h3 className="mt-12 text-xl font-semibold tracking-tight">Salary Snapshot</h3>
              <div className="mt-5 overflow-x-auto overflow-y-hidden rounded-2xl border border-line bg-paper [scrollbar-width:none]">
                <table className="w-full text-left sm:min-w-[480px]">
                  <caption className="sr-only">
                    {program.careers?.field ?? program.shortName} Salaries in India
                  </caption>
                  {/* On phones the header is hidden and each row stacks: role on top, experience and pay below. */}
                  <thead className="max-sm:hidden">
                    <tr className="border-b border-line text-[13px] text-muted">
                      <th scope="col" className="p-4 font-medium">
                        Role
                      </th>
                      <th scope="col" className="p-4 font-medium">
                        Experience
                      </th>
                      <th scope="col" className="p-4 font-medium">
                        Annual Salary in India
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {program.careers.salaries.map((row, index) => (
                      <Item
                        as="tr"
                        index={index}
                        key={row.role}
                        className="border-b border-line last:border-0 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-1 max-sm:p-4"
                      >
                        <th
                          scope="row"
                          className="p-4 text-[15px] font-semibold tracking-tight max-sm:col-span-2 max-sm:p-0"
                        >
                          {row.role}
                        </th>
                        <td className="p-4 text-[15px] max-sm:p-0 max-sm:text-muted">{row.experience}</td>
                        <td className="p-4 text-[15px] font-medium tabular-nums max-sm:p-0 max-sm:text-right">
                          {row.pay}
                        </td>
                      </Item>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-faint">{program.careers.salaryNote}</p>

              <h3 className="mt-12 text-xl font-semibold tracking-tight">Career Path</h3>
              <div className="mt-5">
                <PathTrack steps={program.careers.path.length} dotClass={a.dot} />
                <ol className="grid gap-3 sm:grid-cols-3">
                  {program.careers.path.map((step, index) => (
                    <Item
                      hover
                      index={index}
                      key={step.stage}
                      className="rounded-2xl border border-line bg-paper p-5 transition-[border-color,box-shadow] duration-300 hover:border-ink/15 hover:shadow-soft"
                    >
                      <p className={cn('font-mono text-[12px] uppercase tracking-[0.18em]', a.text)}>
                        Step {index + 1}
                      </p>
                      <p className="mt-2 font-semibold tracking-tight">{step.stage}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{step.roles}</p>
                    </Item>
                  ))}
                </ol>
              </div>
            </>
          )}
        </Block>

        {chooser && (
          <Block
            id="fit"
            eyebrow="Is this course right for you?"
            title={`Compare Our ${chooser.trackName} Courses`}
          >
            <ul className="grid gap-3">
              {chooser.rows.map((row, index) => {
                const current = row.slug === program.slug;
                return (
                  <Item index={index} key={row.slug}>
                    <Link
                      href={`/training-placement/${row.slug}/`}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'group flex items-center justify-between gap-6 rounded-2xl border bg-paper p-5 transition-colors max-sm:flex-col max-sm:items-start max-sm:gap-3',
                        current ? 'border-ink' : 'border-line hover:border-ink/30',
                      )}
                    >
                      <span>
                        <span className="block text-[15px] text-muted">{row.background}</span>
                        <span className="mt-1 block text-[17px] font-semibold tracking-tight">
                          Choose {row.name}
                          {current && (
                            <span className="ml-2 text-[13px] font-normal text-muted">(This Course)</span>
                          )}
                        </span>
                      </span>
                      <CardButton seed={row.slug} tone="light">
                        View Course
                      </CardButton>
                    </Link>
                  </Item>
                );
              })}
            </ul>
            <p className="mt-4">
              <Link
                href={chooser.trackHref}
                className="text-[15px] font-medium underline-offset-4 hover:underline"
              >
                Compare All {chooser.trackName} Courses →
              </Link>
            </p>
          </Block>
        )}
      </div>

      <aside
        className="order-first lg:order-none lg:sticky lg:top-36 lg:self-start lg:transition-[top] lg:duration-500 [[data-header-hidden]_&]:lg:top-20"
        aria-label="Program summary"
      >
        <GlanceCard program={program} />
      </aside>
    </div>
  );
}
