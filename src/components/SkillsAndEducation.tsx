'use client';

import type { ComponentType } from 'react';
import {
  Award,
  BookOpen,
  BrainCircuit,
  Calendar,
  Database,
  GraduationCap,
  Server,
} from 'lucide-react';
import { AnimatedMetric } from '@/components/motion/AnimatedMetric';
import { Reveal } from '@/components/motion/Reveal';
import {
  SpotlightCard,
  type SpotlightAccent,
} from '@/components/motion/SpotlightCard';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

const SKILL_CONFIG: Record<
  string,
  {
    icon: ComponentType<{ className?: string }>;
    accent: SpotlightAccent;
    iconBox: string;
    dot: string;
    hoverBorder: string;
    rowHover: string;
    countBadge: string;
  }
> = {
  'ai-ml': {
    icon: BrainCircuit,
    accent: 'violet',
    iconBox:
      'border-violet-600/20 bg-violet-600/[0.08] text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-300',
    dot: 'bg-violet-600 dark:bg-violet-400',
    hoverBorder: 'hover:border-violet-500/40 dark:border-violet-400/20 dark:hover:border-violet-400/45',
    rowHover: 'hover:border-violet-500/35 dark:hover:border-violet-400/35',
    countBadge:
      'border-violet-600/20 bg-violet-600/[0.06] text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/10 dark:text-violet-300',
  },
  'vector-data': {
    icon: Database,
    accent: 'cyan',
    iconBox:
      'border-cyan-700/20 bg-cyan-600/[0.08] text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-300',
    dot: 'bg-cyan-700 dark:bg-cyan-400',
    hoverBorder: 'hover:border-cyan-600/40 dark:border-cyan-400/20 dark:hover:border-cyan-400/45',
    rowHover: 'hover:border-cyan-600/35 dark:hover:border-cyan-400/35',
    countBadge:
      'border-cyan-700/20 bg-cyan-600/[0.06] text-cyan-800 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300',
  },
  'backend-deploy': {
    icon: Server,
    accent: 'emerald',
    iconBox:
      'border-emerald-700/20 bg-emerald-600/[0.08] text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300',
    dot: 'bg-emerald-600 dark:bg-emerald-400',
    hoverBorder: 'hover:border-emerald-600/40 dark:border-emerald-400/20 dark:hover:border-emerald-400/45',
    rowHover: 'hover:border-emerald-600/35 dark:hover:border-emerald-400/35',
    countBadge:
      'border-emerald-700/20 bg-emerald-600/[0.06] text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300',
  },
};

export function SkillsAndEducation() {
  const { locale } = useLanguage();
  const { ui, skillGroups, education, certifications } = profileData;

  return (
    <>
      <section id="skills" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            index="03"
            eyebrow={ui.skillsEyebrow[locale]}
            title={ui.skillsTitle[locale]}
            subtitle={ui.skillsSubtitle[locale]}
          />

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group, idx) => {
              const cfg = SKILL_CONFIG[group.id] ?? SKILL_CONFIG['ai-ml'];
              const Icon = cfg.icon;

              return (
                <Reveal
                  key={group.id}
                  delay={idx * 90}
                  variant="scale-in"
                  className="h-full"
                >
                  <SpotlightCard
                    as="article"
                    accent={cfg.accent}
                    className={`group flex h-full flex-col rounded-2xl border border-slate-900/10 bg-[var(--bg-surface)] p-6 dark:bg-[#0B1020]/90 ${cfg.hoverBorder}`}
                  >
                    <div className="relative z-[3] flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${cfg.iconBox}`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
                            {group.title[locale]}
                          </h3>
                        </div>
                        <span
                          className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${cfg.countBadge}`}
                        >
                          0{group.items.length}
                        </span>
                      </div>

                      <div className="mt-5 h-px w-full bg-[var(--border-subtle)]" />

                      <ul className="mt-5 space-y-2.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 rounded-xl border border-slate-900/[0.08] bg-[var(--bg-surface-inset)]/80 px-3.5 py-2.5 text-sm font-medium leading-snug text-slate-700 transition-colors duration-200 dark:border-white/[0.08] dark:text-slate-200 ${cfg.rowHover}`}
                          >
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${cfg.dot}`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="education" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            eyebrow={ui.educationEyebrow[locale]}
            title={ui.educationTitle[locale]}
          />

          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <Reveal
              delay={0}
              variant="slide-left"
              className="flex lg:col-span-7"
            >
              <SpotlightCard
                as="article"
                accent="violet"
                className="group flex w-full flex-col justify-between rounded-2xl border border-slate-900/10 bg-[var(--bg-surface)] p-6 hover:border-violet-500/40 sm:p-8 dark:border-violet-400/20 dark:bg-[#0B1020]/90 dark:hover:border-violet-400/45"
              >
                <div className="relative z-[3] flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-600/20 bg-violet-600/[0.08] text-violet-700 transition-transform duration-300 group-hover:scale-105 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-300">
                          <GraduationCap
                            className="h-6 w-6"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                            {education.school[locale]}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-slate-600 sm:text-[15px] dark:text-slate-300">
                            {education.major[locale]}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-[var(--bg-surface-inset)] px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                        <Calendar
                          className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400"
                          aria-hidden="true"
                        />
                        {education.period}
                      </span>
                    </div>

                    <div className="mt-6 rounded-xl border border-violet-600/20 bg-violet-600/[0.05] px-4 py-4 sm:px-5 dark:border-violet-400/25 dark:bg-violet-500/10">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {education.majorGpaLabel[locale]}
                        </span>
                        <span className="font-mono text-2xl font-bold tracking-tight text-violet-700 sm:text-[1.75rem] dark:text-violet-300">
                          <AnimatedMetric value={3.1} decimals={1} />
                          <span className="ml-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                            / 4.0
                          </span>
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10"
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400"
                          style={{ width: '77.5%' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <BookOpen
                          className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400"
                          aria-hidden="true"
                        />
                        {education.courseworkLabel[locale]}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {ui.courseworkCount?.[locale] ?? '4 core courses'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {education.coursework.map((course) => (
                        <div
                          key={course.en}
                          className="flex items-center gap-2.5 rounded-xl border border-slate-900/[0.08] bg-[var(--bg-surface-inset)]/80 px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors duration-200 hover:border-violet-500/35 hover:text-slate-900 sm:text-[13px] dark:border-white/[0.08] dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:text-slate-50"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-700 dark:bg-cyan-400"
                          />
                          <span>{course[locale]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cyan-800 dark:text-cyan-300">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>{ui.certificationsTitle[locale]}</span>
              </div>

              <div className="flex flex-1 flex-col gap-4">
                {certifications.map((cert, idx) => (
                  <Reveal
                    key={cert.title}
                    delay={90 + idx * 90}
                    variant="slide-right"
                    className="flex flex-1"
                  >
                    <SpotlightCard
                      as="article"
                      accent="cyan"
                      className="group flex flex-1 items-start gap-4 rounded-2xl border border-slate-900/10 bg-[var(--bg-surface)] p-5 hover:border-cyan-600/40 sm:p-6 dark:border-cyan-400/20 dark:bg-[#0B1020]/90 dark:hover:border-cyan-400/45"
                    >
                      <div className="relative z-[3] flex flex-1 items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-700/20 bg-cyan-600/[0.08] text-cyan-800 transition-transform duration-300 group-hover:scale-105 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-300">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-slate-50">
                              {cert.title}
                            </h3>
                            <span className="shrink-0 rounded-full border border-cyan-700/25 bg-cyan-600/[0.08] px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-200">
                              {cert.year}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
