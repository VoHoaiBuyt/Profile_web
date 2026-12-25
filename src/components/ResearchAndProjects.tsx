'use client';

import {
  Calendar,
  Cpu,
  Database,
  FileText,
  FlaskConical,
  Layers,
  ScanFace,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { AnimatedMetric } from '@/components/motion/AnimatedMetric';
import { Reveal } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

const SHAP_BARS = [
  { width: '88%', color: 'bg-violet-600 dark:bg-violet-400' },
  { width: '68%', color: 'bg-indigo-600 dark:bg-indigo-400' },
  { width: '52%', color: 'bg-cyan-600 dark:bg-cyan-400' },
  { width: '36%', color: 'bg-emerald-600 dark:bg-emerald-400' },
] as const;

const BENCHMARK_MODELS = [
  'XGBoost',
  'Random Forest',
  'Logistic Regression',
] as const;

function ProjectSchematic({
  projectId,
  locale,
}: {
  projectId: string;
  locale: 'vi' | 'en';
}) {
  if (projectId === 'rinrec') {
    const steps = [
      { icon: ScanFace, label: locale === 'vi' ? 'CNN Face' : 'CNN Face' },
      { icon: Cpu, label: locale === 'vi' ? 'ML Profile' : 'ML Profile' },
      { icon: Layers, label: 'Top-K API' },
    ];
    return (
      <div
        aria-hidden="true"
        className="mb-5 flex items-center justify-between gap-2 rounded-xl border border-violet-600/15 bg-violet-600/[0.045] px-3.5 py-2.5 dark:border-violet-400/20 dark:bg-violet-500/[0.07]"
      >
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={step.label}
              className="flex flex-1 items-center gap-2 last:flex-none"
            >
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-violet-600/20 bg-white text-violet-700 dark:border-violet-400/25 dark:bg-[#0B1020] dark:text-violet-300">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-[10px] font-semibold text-violet-800 dark:text-violet-200">
                  {step.label}
                </span>
              </div>
              {idx < steps.length - 1 ? (
                <div className="hidden h-px flex-1 bg-gradient-to-r from-violet-500/45 to-violet-500/15 sm:block" />
              ) : null}
            </div>
          );
        })}
      </div>
    );
  }

  const ragSteps = [
    { icon: FileText, label: 'PDF / MD' },
    { icon: Database, label: 'ChromaDB' },
    { icon: Sparkles, label: 'Ollama LLM' },
  ];
  return (
    <div
      aria-hidden="true"
      className="mb-5 flex items-center justify-between gap-2 rounded-xl border border-cyan-700/15 bg-cyan-600/[0.045] px-3.5 py-2.5 dark:border-cyan-400/20 dark:bg-cyan-500/[0.07]"
    >
      {ragSteps.map((step, idx) => {
        const Icon = step.icon;
        return (
          <div
            key={step.label}
            className="flex flex-1 items-center gap-2 last:flex-none"
          >
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-cyan-700/20 bg-white text-cyan-800 dark:border-cyan-400/25 dark:bg-[#0B1020] dark:text-cyan-300">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="font-mono text-[10px] font-semibold text-cyan-900 dark:text-cyan-200">
                {step.label}
              </span>
            </div>
            {idx < ragSteps.length - 1 ? (
              <div className="hidden h-px flex-1 bg-gradient-to-r from-cyan-500/45 to-cyan-500/15 sm:block" />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function ResearchAndProjects() {
  const { locale } = useLanguage();
  const { ui, research, projects } = profileData;

  // Circular SVG gauge constants for F1-score 0.84
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - 0.84);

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
              const parsedNumber =
                metricParts.length === 2 ? Number.parseFloat(metricParts[1]) : NaN;
              const hasNumericMetric = Number.isFinite(parsedNumber);

              return (
                <Reveal key={item.id} delay={itemIdx * 90} variant="scale-in">
                  <SpotlightCard
                    as="article"
                    accent="violet"
                    className="overflow-hidden rounded-2xl border border-slate-900/10 bg-[var(--bg-surface)] hover:border-violet-500/40 dark:border-violet-400/20 dark:bg-[#0B1020]/90 dark:hover:border-violet-400/45"
                  >
                    {/* Top hairline gradient accent */}
                    <div
                      aria-hidden="true"
                      className="h-[2px] w-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400"
                    />

                    <div className="relative z-[3] grid lg:grid-cols-12">
                      <div className="flex flex-col p-6 sm:p-8 lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-600/25 bg-violet-600/[0.08] px-3 py-1 text-xs font-semibold text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200">
                            <UserCheck
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {item.role[locale]}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-[var(--bg-surface-inset)] px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                            <Calendar
                              className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400"
                              aria-hidden="true"
                            />
                            {item.period[locale]}
                          </span>
                        </div>

                        <h3 className="mt-4 text-balance text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                          {item.title[locale]}
                        </h3>

                        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                          {item.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300"
                                aria-hidden="true"
                              />
                              <span>{highlight[locale]}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-7 border-t border-[var(--border-subtle)] pt-5">
                          <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            <Layers
                              className="h-3.5 w-3.5 text-violet-700 dark:text-violet-400"
                              aria-hidden="true"
                            />
                            {ui.techStack[locale]}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {item.tech.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-slate-900/10 bg-[var(--bg-surface-inset)] px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors duration-200 hover:border-violet-500/40 hover:text-violet-700 dark:border-white/10 dark:text-slate-200 dark:hover:border-violet-400/45 dark:hover:text-violet-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <aside className="flex flex-col justify-between gap-5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-inset)]/75 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">
                              <FlaskConical
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {ui.metricLabel[locale]}
                            </span>
                            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              {ui.researchFocus?.[locale] ?? 'Model Benchmark'}
                            </span>
                          </div>

                          {/* Circular Gauge + Metric */}
                          <div className="mt-5 flex items-center gap-5">
                            <div className="relative h-24 w-24 shrink-0">
                              <svg
                                viewBox="0 0 96 96"
                                className="h-full w-full -rotate-90"
                                aria-hidden="true"
                              >
                                <defs>
                                  <linearGradient
                                    id="f1-gauge-grad"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="100%"
                                  >
                                    <stop offset="0%" stopColor="#7C3AED" />
                                    <stop offset="100%" stopColor="#22D3EE" />
                                  </linearGradient>
                                </defs>
                                <circle
                                  cx="48"
                                  cy="48"
                                  r={radius}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="7"
                                  className="text-slate-200 dark:text-white/10"
                                />
                                <circle
                                  cx="48"
                                  cy="48"
                                  r={radius}
                                  fill="none"
                                  stroke="url(#f1-gauge-grad)"
                                  strokeWidth="7"
                                  strokeLinecap="round"
                                  strokeDasharray={circumference}
                                  strokeDashoffset={strokeOffset}
                                />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="font-mono text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                                  {hasNumericMetric ? (
                                    <AnimatedMetric
                                      value={parsedNumber}
                                      decimals={2}
                                    />
                                  ) : (
                                    '0.84'
                                  )}
                                </span>
                                <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                                  F1
                                </span>
                              </div>
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {metricParts[0]}
                              </p>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {BENCHMARK_MODELS.map((model) => (
                                  <span
                                    key={model}
                                    className="rounded-md border border-slate-900/10 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-white/10 dark:bg-[#0B1020] dark:text-slate-300"
                                  >
                                    {model}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* SHAP Explainability Card */}
                        <div className="rounded-xl border border-violet-600/20 bg-[var(--bg-surface)] p-4 transition-colors duration-200 hover:border-violet-500/45 dark:border-violet-400/25">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
                              <Sparkles
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>SHAP Explainability</span>
                            </div>
                            <span className="rounded-md bg-emerald-600/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                              XAI
                            </span>
                          </div>

                          <div
                            aria-hidden="true"
                            className="mt-3 space-y-1.5"
                          >
                            {SHAP_BARS.map((bar, idx) => (
                              <div
                                key={idx}
                                className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.08]"
                              >
                                <div
                                  className={`h-full rounded-full ${bar.color}`}
                                  style={{ width: bar.width }}
                                />
                              </div>
                            ))}
                          </div>

                          <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-300">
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
            {projects.map((project, projectIdx) => {
              const isRag = project.id === 'local-rag';
              const accent = isRag ? 'cyan' : 'violet';

              return (
                <Reveal
                  key={project.id}
                  delay={projectIdx * 100}
                  variant={projectIdx % 2 === 0 ? 'slide-left' : 'slide-right'}
                  className="h-full"
                >
                  <SpotlightCard
                    as="article"
                    accent={accent}
                    tilt
                    className={`flex h-full flex-col rounded-2xl border border-slate-900/10 bg-[var(--bg-surface)] p-6 sm:p-7 ${
                      isRag
                        ? 'hover:border-cyan-600/45 dark:border-cyan-400/20 dark:bg-[#0B1020]/90 dark:hover:border-cyan-400/50'
                        : 'hover:border-violet-500/45 dark:border-violet-400/20 dark:bg-[#0B1020]/90 dark:hover:border-violet-400/50'
                    }`}
                  >
                    <div className="relative z-[3] flex flex-1 flex-col">
                      <ProjectSchematic projectId={project.id} locale={locale} />

                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        {project.badge ? (
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                              isRag
                                ? 'border-cyan-700/25 bg-cyan-600/[0.08] text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-200'
                                : 'border-violet-600/25 bg-violet-600/[0.08] text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200'
                            }`}
                          >
                            {project.badge[locale]}
                          </span>
                        ) : null}
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-[var(--bg-surface-inset)] px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:text-slate-300">
                          <Calendar
                            className={`h-3 w-3 ${
                              isRag
                                ? 'text-cyan-700 dark:text-cyan-400'
                                : 'text-violet-700 dark:text-violet-400'
                            }`}
                            aria-hidden="true"
                          />
                          {project.period[locale]}
                        </span>
                      </div>

                      <h3 className="mt-4 text-balance text-lg font-bold leading-snug tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                        {project.title[locale]}
                      </h3>

                      <p
                        className={`mt-1.5 text-sm font-semibold ${
                          isRag
                            ? 'text-cyan-800 dark:text-cyan-300'
                            : 'text-violet-700 dark:text-violet-300'
                        }`}
                      >
                        {project.role[locale]}
                      </p>

                      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isRag
                                  ? 'bg-cyan-700 dark:bg-cyan-400'
                                  : 'bg-violet-600 dark:bg-violet-400'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{highlight[locale]}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6">
                        <div className="border-t border-[var(--border-subtle)] pt-4">
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                              <span
                                key={tech}
                                className={`rounded-lg border border-slate-900/10 bg-[var(--bg-surface-inset)] px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors duration-200 dark:border-white/10 dark:text-slate-200 ${
                                  isRag
                                    ? 'hover:border-cyan-600/45 hover:text-cyan-800 dark:hover:border-cyan-400/45 dark:hover:text-cyan-200'
                                    : 'hover:border-violet-500/45 hover:text-violet-700 dark:hover:border-violet-400/45 dark:hover:text-violet-200'
                                }`}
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
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
