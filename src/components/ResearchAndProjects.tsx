'use client';

import { RagPipelineDiagram } from './RagPipelineDiagram';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

const BENCHMARK_MODELS = 'XGBoost, Random Forest, Logistic Regression';

const RINREC_FLOW = [
  {
    step: '01',
    vi: 'Xác thực khuôn mặt (CNN)',
    en: 'Face Verification (CNN)',
  },
  {
    step: '02',
    vi: 'Phân tích hành vi dịch vụ (ML)',
    en: 'Usage Behavior Analysis (ML)',
  },
  {
    step: '03',
    vi: 'Gợi ý Top-K qua FastAPI & Docker',
    en: 'Top-K API via FastAPI & Docker',
  },
] as const;

export function ResearchAndProjects() {
  const { locale } = useLanguage();
  const { ui, research, projects } = profileData;

  const ragProject = projects.find((item) => item.id === 'local-rag');
  const rinrecProject = projects.find((item) => item.id === 'rinrec');

  return (
    <>
      {/* 01: Research Monograph Spread (4/8 split) */}
      <section id="experience" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            eyebrow={ui.researchEyebrow[locale]}
            title={ui.researchTitle[locale]}
            subtitle={ui.researchSubtitle[locale]}
          />

          <div className="space-y-12">
            {research.map((item) => (
              <article
                key={item.id}
                className="grid gap-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left spec column */}
                <aside className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-5 sm:p-6 lg:col-span-4">
                  <div className="pb-5 border-b border-[var(--border-hairline)]">
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      {ui.metricLabel[locale]}
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-2.5">
                      <span className="font-mono text-4xl font-bold tabular-nums tracking-tight text-[var(--accent)]">
                        0.84
                      </span>
                      <span className="font-mono text-sm font-semibold text-[var(--ink-primary)]">
                        F1-score
                      </span>
                    </div>
                  </div>

                  <dl className="divide-y divide-[var(--border-hairline)] text-sm">
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">
                        {ui.researchRoleLabel[locale]}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                        {item.role[locale]}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">
                        {ui.researchPeriodLabel[locale]}
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[var(--ink-primary)]">
                        {item.period[locale]}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">
                        {ui.researchModelsLabel[locale]}
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {BENCHMARK_MODELS}
                      </dd>
                    </div>
                    <div className="pt-3.5">
                      <dt className="text-xs font-medium text-[var(--ink-muted)]">
                        {ui.researchMethodLabel[locale]}
                      </dt>
                      <dd className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {ui.metricExplain[locale]}
                      </dd>
                    </div>
                  </dl>
                </aside>

                {/* Right editorial narrative */}
                <div className="flex flex-col justify-between lg:col-span-8">
                  <div>
                    <h3 className="text-balance text-xl font-bold leading-snug tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                      {item.title[locale]}
                    </h3>

                    <ol className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
                      {item.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3.5">
                          <span className="mt-1 shrink-0 font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span>{highlight[locale]}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
                    <p className="mb-2.5 text-xs font-medium text-[var(--ink-muted)]">
                      {ui.techStack[locale]}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {item.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02: Varied Horizontal Case-Study Spreads */}
      <section id="projects" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            eyebrow={ui.projectsEyebrow[locale]}
            title={ui.projectsTitle[locale]}
            subtitle={ui.projectsSubtitle[locale]}
          />

          <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {/* Case Study 1: Local RAG (6/6 split with interactive ARIA tab diagram) */}
            {ragProject ? (
              <article className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-start lg:gap-10 lg:pb-14">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">
                      {ragProject.role[locale]}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="font-mono tabular-nums">
                      {ragProject.period[locale]}
                    </span>
                  </div>

                  <h3 className="mt-3 text-balance text-xl font-bold leading-snug tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                    {ragProject.title[locale]}
                  </h3>

                  <ul className="mt-5 space-y-3 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                    {ragProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-[5px] w-[5px] shrink-0 rounded-[1px] bg-[var(--accent)]"
                        />
                        <span>{highlight[locale]}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {ragProject.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <RagPipelineDiagram />
                </div>
              </article>
            ) : null}

            {/* Case Study 2: RinRec (4/8 asymmetric split with typographic pipeline flow) */}
            {rinrecProject ? (
              <article className="grid gap-8 pt-12 pb-12 lg:grid-cols-12 lg:items-start lg:gap-10 lg:pt-14 lg:pb-14">
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
                    <span className="font-semibold text-[var(--accent)]">
                      {rinrecProject.role[locale]}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="font-mono tabular-nums">
                      {rinrecProject.period[locale]}
                    </span>
                  </div>

                  <ol className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                    {RINREC_FLOW.map((step) => (
                      <li
                        key={step.step}
                        className="flex items-baseline gap-3 py-3 text-sm"
                      >
                        <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                          {step.step}
                        </span>
                        <span className="font-medium text-[var(--ink-primary)]">
                          {step[locale]}
                        </span>
                      </li>
                    ))}
                  </ol>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {rinrecProject.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="text-balance text-xl font-bold leading-snug tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                    {rinrecProject.title[locale]}
                  </h3>

                  <ul className="mt-5 space-y-3.5 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
                    {rinrecProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-[5px] w-[5px] shrink-0 rounded-[1px] bg-[var(--accent)]"
                        />
                        <span>{highlight[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
