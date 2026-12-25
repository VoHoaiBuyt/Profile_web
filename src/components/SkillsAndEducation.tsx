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
import { SectionHeader } from './SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

const SKILL_ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  'ai-ml': BrainCircuit,
  'vector-data': Database,
  'backend-deploy': Server,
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
              const Icon = SKILL_ICON_MAP[group.id] ?? BrainCircuit;

              return (
                <Reveal key={group.id} delay={idx * 90} className="h-full">
                  <SpotlightCard
                    as="article"
                    className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-teal-600/35 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
                  >
                    <div className="relative z-[3] flex flex-1 flex-col">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-700/20 bg-teal-50 text-[#0F6A62] transition-transform duration-300 group-hover:scale-105 dark:border-teal-400/25 dark:bg-teal-500/10 dark:text-[#2DD4BF]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg dark:text-slate-100">
                          {group.title[locale]}
                        </h3>
                      </div>

                      <div className="mt-5 h-px w-full bg-slate-200/80 dark:bg-teal-500/15" />

                      <ul className="mt-5 space-y-2.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-slate-50/75 px-3 py-2.5 text-sm font-medium leading-snug text-slate-700 transition-colors duration-200 hover:border-teal-600/30 dark:border-teal-500/15 dark:bg-[#091014]/80 dark:text-slate-200 dark:hover:border-teal-400/30"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6A62] dark:bg-[#2DD4BF]"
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
            <Reveal delay={0} className="flex lg:col-span-7">
              <SpotlightCard
                as="article"
                className="group flex w-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-teal-600/35 sm:p-8 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
              >
                <div className="relative z-[3] flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-700/20 bg-teal-50 text-[#0F6A62] transition-transform duration-300 group-hover:scale-105 dark:border-teal-400/25 dark:bg-teal-500/10 dark:text-[#2DD4BF]">
                          <GraduationCap className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                            {education.school[locale]}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-slate-600 sm:text-[15px] dark:text-slate-300">
                            {education.major[locale]}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-teal-500/15 dark:bg-[#091014] dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-[#0F6A62] dark:text-[#14B8A6]" aria-hidden="true" />
                        {education.period}
                      </span>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-teal-700/20 bg-teal-50/75 px-4 py-3.5 sm:px-5 dark:border-teal-400/25 dark:bg-teal-500/10">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {education.majorGpaLabel[locale]}
                      </span>
                      <span className="font-mono text-xl font-semibold tracking-tight text-[#0F6A62] sm:text-2xl dark:text-[#2DD4BF]">
                        {education.majorGpaValue}
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-slate-200/80 pt-5 dark:border-teal-500/15">
                    <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <BookOpen className="h-3.5 w-3.5 text-[#0F6A62] dark:text-[#14B8A6]" aria-hidden="true" />
                      {education.courseworkLabel[locale]}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {education.coursework.map((course) => (
                        <span
                          key={course.en}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-200 hover:border-teal-600/35 hover:text-slate-900 sm:text-[13px] dark:border-teal-500/20 dark:bg-[#091014] dark:text-slate-200 dark:hover:border-teal-400/35 dark:hover:text-slate-100"
                        >
                          {course[locale]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0F6A62] dark:text-[#2DD4BF]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>{ui.certificationsTitle[locale]}</span>
              </div>

              <div className="flex flex-1 flex-col gap-4">
                {certifications.map((cert, idx) => (
                  <Reveal
                    key={cert.title}
                    delay={90 + idx * 90}
                    className="flex flex-1"
                  >
                    <SpotlightCard
                      as="article"
                      className="group flex flex-1 items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:border-teal-600/35 sm:p-6 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
                    >
                      <div className="relative z-[3] flex flex-1 items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-700/20 bg-teal-50 text-[#0F6A62] transition-transform duration-300 group-hover:scale-105 dark:border-teal-400/25 dark:bg-teal-500/10 dark:text-[#2DD4BF]">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
                              {cert.title}
                            </h3>
                            <span className="shrink-0 rounded-full border border-teal-700/20 bg-teal-50 px-2.5 py-0.5 font-mono text-xs font-medium text-[#0F6A62] dark:border-teal-400/25 dark:bg-teal-500/10 dark:text-[#2DD4BF]">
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
