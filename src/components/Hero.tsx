'use client';

import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

export function Hero() {
  const { locale } = useLanguage();
  const { ui, name, role, tagline, objective, location, availability, contact, education } =
    profileData;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        {/* Top editorial dateline */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[var(--border-hairline)] pb-4 text-xs sm:text-sm">
          <span className="text-[var(--ink-muted)]">{location[locale]}</span>
          <span className="inline-flex items-center gap-2 font-medium text-[var(--status-open)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-[1px] bg-[var(--status-open)]"
            />
            <span>{availability[locale]}</span>
          </span>
        </div>

        {/* Asymmetric 7/5 masthead */}
        <div className="mt-8 grid items-start gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="text-balance text-[clamp(2.5rem,5.4vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--ink-primary)]">
              {name}
            </h1>

            <p className="mt-3 font-mono text-sm font-semibold text-[var(--accent)] sm:text-base">
              {role[locale]}
            </p>

            <p className="mt-6 max-w-2xl text-lg font-semibold leading-snug text-[var(--ink-primary)] sm:text-xl">
              {tagline[locale]}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
              {objective[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] active:translate-y-px"
              >
                {ui.viewProjects[locale]}
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-transparent px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface-muted)] active:translate-y-px"
              >
                {ui.contactMe[locale]}
              </a>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-5 w-px bg-[var(--border-hairline)] sm:inline-block"
              />

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center gap-1 px-2 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true" className="text-xs">
                    ↗
                  </span>
                </a>
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center gap-1 px-2 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  <span>Facebook</span>
                  <span aria-hidden="true" className="text-xs">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right tabular dossier fact-sheet */}
          <aside
            aria-label={locale === 'vi' ? 'Tóm tắt hồ sơ' : 'Profile Summary'}
            className="border-t border-[var(--border-hairline)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <dl className="divide-y divide-[var(--border-hairline)]">
              <div className="pb-5">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  {ui.researchMetricShortLabel[locale]}
                </dt>
                <dd className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-bold tabular-nums tracking-tight text-[var(--accent)] sm:text-4xl">
                    0.84
                  </span>
                  <span className="text-sm font-medium text-[var(--ink-secondary)]">
                    F1-score
                  </span>
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  {ui.gpaShortLabel[locale]}
                </dt>
                <dd className="mt-1.5 font-mono text-2xl font-bold tabular-nums tracking-tight text-[var(--ink-primary)]">
                  {education.majorGpaValue}
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  {ui.periodShortLabel[locale]}
                </dt>
                <dd className="mt-1.5 font-mono text-lg font-semibold tabular-nums text-[var(--ink-primary)]">
                  {education.period}
                </dd>
                <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                  {education.major[locale]}
                </p>
              </div>

              <div className="pt-5">
                <dt className="text-xs font-medium text-[var(--ink-muted)]">
                  {ui.focusLabel[locale]}
                </dt>
                <dd className="mt-1.5 font-mono text-sm leading-relaxed text-[var(--ink-primary)]">
                  LLMs, RAG, Vector Databases, FastAPI
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
