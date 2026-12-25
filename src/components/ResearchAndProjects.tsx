'use client';

import { Calendar, FlaskConical, Layers, Sparkles, UserCheck } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

export function ResearchAndProjects() {
  const { locale } = useLanguage();
  const { ui, research, projects } = profileData;

  return (
    <>
      <section id="experience" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            eyebrow={ui.researchEyebrow[locale]}
            title={ui.researchTitle[locale]}
            subtitle={ui.researchSubtitle[locale]}
          />

          <div className="space-y-6">
            {research.map((item, itemIdx) => {
              const metricText = item.badge?.[locale] ?? 'F1-score 0.84';
              const metricParts = metricText.split(' ');
              const hasSplitMetric = metricParts.length === 2;

              return (
                <Reveal key={item.id} delay={itemIdx * 90}>
                  <SpotlightCard
                    as="article"
                    className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:border-teal-600/35 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
                  >
                    <div className="relative z-[3] grid lg:grid-cols-12">
                    <div className="flex flex-col p-6 sm:p-8 lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/20 bg-teal-50 px-3 py-1 text-xs font-medium text-[#0F6A62] dark:border-teal-400/25 dark:bg-teal-500/10 dark:text-[#2DD4BF]">
                          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.role[locale]}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-teal-500/15 dark:bg-[#091014] dark:text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-[#0F6A62] dark:text-[#14B8A6]" aria-hidden="true" />
                          {item.period[locale]}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                        {item.title[locale]}
                      </h3>

                      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                        {item.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6A62] dark:bg-[#2DD4BF]"
                              aria-hidden="true"
                            />
                            <span>{highlight[locale]}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 border-t border-slate-200/80 pt-5 dark:border-teal-500/15">
                        <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          <Layers className="h-3.5 w-3.5 text-[#0F6A62] dark:text-[#14B8A6]" aria-hidden="true" />
                          {ui.techStack[locale]}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {item.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors duration-200 hover:border-teal-600/40 hover:text-[#0F6A62] dark:border-teal-500/20 dark:bg-[#091014] dark:text-slate-200 dark:hover:border-teal-400/45 dark:hover:text-[#2DD4BF]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <aside className="flex flex-col justify-between gap-6 border-t border-slate-200/80 bg-slate-50/80 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l dark:border-teal-500/15 dark:bg-[#091014]/90">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0F6A62] dark:text-[#2DD4BF]">
                          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                          {ui.metricLabel[locale]}
                        </div>

                        <div className="mt-4">
                          {hasSplitMetric ? (
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                              <span className="font-mono text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {metricParts[0]}
                              </span>
                              <span className="font-mono text-4xl font-semibold tracking-tight text-[#0F6A62] sm:text-5xl dark:text-[#2DD4BF]">
                                {metricParts[1]}
                              </span>
                            </div>
                          ) : (
                            <div className="font-mono text-3xl font-semibold tracking-tight text-[#0F6A62] dark:text-[#2DD4BF]">
                              {metricText}
                            </div>
                          )}
                          <div className="mt-3 h-px w-full bg-gradient-to-r from-[#0F6A62]/40 via-[#14B8A6]/30 to-transparent dark:from-[#2DD4BF]/50 dark:via-[#14B8A6]/20" />
                        </div>
                      </div>

                      <div className="rounded-xl border border-teal-700/15 bg-white/90 p-4 transition-colors duration-200 hover:border-teal-600/40 dark:border-teal-400/20 dark:bg-[#0D1418] dark:hover:border-teal-400/45">
                        <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#0F6A62] dark:text-[#2DD4BF]">
                          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>SHAP Explainability</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-300">
                          {ui.metricExplain[locale]}
                        </p>
                      </div>
                    </aside>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            eyebrow={ui.projectsEyebrow[locale]}
            title={ui.projectsTitle[locale]}
            subtitle={ui.projectsSubtitle[locale]}
          />

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, projectIdx) => (
              <Reveal key={project.id} delay={projectIdx * 100} className="h-full">
                <SpotlightCard
                  as="article"
                  className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-teal-600/35 sm:p-7 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
                >
                  <div className="relative z-[3] flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  {project.badge && (
                    <span className="inline-flex items-center rounded-full border border-teal-700/20 bg-teal-50 px-3 py-1 font-mono text-xs font-medium text-[#0F6A62] dark:border-teal-400/25 dark:bg-teal-500/10 dark:text-[#2DD4BF]">
                      {project.badge[locale]}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-teal-500/15 dark:bg-[#091014] dark:text-slate-300">
                    <Calendar className="h-3 w-3 text-[#0F6A62] dark:text-[#14B8A6]" aria-hidden="true" />
                    {project.period[locale]}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-slate-900 sm:text-xl dark:text-slate-100">
                  {project.title[locale]}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-[#0F6A62] dark:text-[#14B8A6]">
                  {project.role[locale]}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6A62] dark:bg-[#2DD4BF]"
                        aria-hidden="true"
                      />
                      <span>{highlight[locale]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="border-t border-slate-200/80 pt-4 dark:border-teal-500/15">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors duration-200 hover:border-teal-600/40 hover:text-[#0F6A62] dark:border-teal-500/20 dark:bg-[#091014] dark:text-slate-200 dark:hover:border-teal-400/45 dark:hover:text-[#2DD4BF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
