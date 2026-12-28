'use client';

import { SectionHeader } from './SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

export function SkillsAndEducation() {
  const { locale } = useLanguage();
  const { ui, skillGroups, education, certifications } = profileData;

  return (
    <>
      {/* 03: Technical Specification Ledger */}
      <section id="skills" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="03"
            eyebrow={ui.skillsEyebrow[locale]}
            title={ui.skillsTitle[locale]}
            subtitle={ui.skillsSubtitle[locale]}
          />

          <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {skillGroups.map((group, idx) => (
              <div
                key={group.id}
                className="grid gap-4 py-6 sm:py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-baseline gap-3 md:col-span-4">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold tracking-tight text-[var(--ink-primary)] sm:text-lg">
                    {group.title[locale]}
                  </h3>
                </div>

                <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 md:col-span-8">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[11px] h-px w-3 shrink-0 bg-[var(--border-strong)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04: 7/5 Paper Sheet + Open Ledger */}
      <section id="education" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            eyebrow={ui.educationEyebrow[locale]}
            title={ui.educationTitle[locale]}
          />

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Single deliberate paper sheet */}
            <article className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                    {education.school[locale]}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[var(--ink-secondary)]">
                    {education.major[locale]}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-[var(--ink-muted)]">
                  {education.period}
                </span>
              </div>

              <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--ink-secondary)]">
                    {education.majorGpaLabel[locale]}
                  </span>
                  <span className="font-mono text-2xl font-bold tabular-nums text-[var(--accent)]">
                    {education.majorGpaValue}
                  </span>
                </div>
                <div
                  role="img"
                  aria-label={`${education.majorGpaLabel[locale]}: ${education.majorGpaValue}`}
                  className="mt-2.5 h-2 w-full overflow-hidden rounded-[2px] bg-[var(--bg-surface-muted)]"
                >
                  <div
                    className="h-full bg-[var(--accent)]"
                    style={{ width: '77.5%' }}
                  />
                </div>
              </div>

              <div className="mt-7 border-t border-[var(--border-hairline)] pt-5">
                <p className="mb-3 text-xs font-medium text-[var(--ink-muted)]">
                  {education.courseworkLabel[locale]}
                </p>
                <ul className="grid gap-x-6 sm:grid-cols-2">
                  {education.coursework.map((course) => (
                    <li
                      key={course.en}
                      className="border-t border-[var(--border-hairline)] py-2.5 text-sm font-medium text-[var(--ink-primary)]"
                    >
                      {course[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Open canvas certifications ledger */}
            <div className="lg:col-span-5">
              <h3 className="text-base font-bold tracking-tight text-[var(--ink-primary)] sm:text-lg">
                {ui.certificationsTitle[locale]}
              </h3>

              <ol className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="grid grid-cols-[56px_minmax(0,1fr)] items-baseline gap-4 py-4"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                      {cert.year}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold leading-snug text-[var(--ink-primary)]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                        {cert.issuer}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
