'use client';

import { useEffect, useRef, useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

type CopyStatus = 'idle' | 'copied' | 'error';

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ActivitiesAndFooter() {
  const { locale } = useLanguage();
  const { ui, activities, interests, contact, location, name, role } =
    profileData;

  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const textarea = document.createElement('textarea');
      textarea.value = contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    setCopyStatus(ok ? 'copied' : 'error');

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCopyStatus('idle');
    }, ok ? 2400 : 4000);
  };

  const liveAnnouncement =
    copyStatus === 'copied'
      ? ui.emailCopied[locale]
      : copyStatus === 'error'
        ? ui.copyError[locale]
        : '';

  return (
    <>
      {/* 05: Chronological Notes + Margin Column */}
      <section id="activities" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            eyebrow={ui.activitiesEyebrow[locale]}
            title={ui.activitiesTitle[locale]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <ol className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] lg:col-span-8">
              {activities.map((activity) => (
                <li
                  key={activity.title.en}
                  className="grid gap-2 py-5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6 sm:py-6 first:pt-0"
                >
                  <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                      {activity.year}
                    </span>
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {activity.role[locale]}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-snug text-[var(--ink-primary)] sm:text-lg">
                      {activity.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                      {activity.description[locale]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <aside className="border-t border-[var(--border-hairline)] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                {ui.interestsTitle[locale]}
              </h3>
              <ul className="mt-4 space-y-3">
                {interests.map((interest) => (
                  <li
                    key={interest.en}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[5px] w-[5px] shrink-0 rounded-[1px] bg-[var(--accent)]"
                    />
                    <span>{interest[locale]}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* 06: Direct Action Block */}
      <section id="contact" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="06"
            eyebrow={ui.contactEyebrow[locale]}
            title={ui.contactTitle[locale]}
            subtitle={ui.contactSubtitle[locale]}
          />

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="min-w-0 lg:col-span-7">
                <p className="text-xs font-medium text-[var(--ink-muted)]">
                  Email
                </p>

                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={`mailto:${contact.email}`}
                    className="min-w-0 break-all font-mono text-lg font-bold tracking-tight text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] sm:text-2xl"
                  >
                    {contact.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors active:translate-y-px ${
                      copyStatus === 'copied'
                        ? 'border-[var(--status-open)] bg-[var(--bg-surface-muted)] text-[var(--status-open)]'
                        : copyStatus === 'error'
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-deep)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--accent)]'
                    }`}
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <CheckIcon className="h-4 w-4 shrink-0" />
                        <span>{ui.emailCopied[locale]}</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4 shrink-0" />
                        <span>{ui.copyEmail[locale]}</span>
                      </>
                    )}
                  </button>
                </div>

                {copyStatus === 'error' ? (
                  <p
                    role="alert"
                    className="mt-2 text-xs font-medium text-[var(--accent-deep)]"
                  >
                    {ui.copyError[locale]}
                  </p>
                ) : null}

                <span role="status" aria-live="polite" className="sr-only">
                  {liveAnnouncement}
                </span>

                <p className="mt-4 text-sm text-[var(--ink-muted)]">
                  {location[locale]}
                </p>
              </div>

              <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] lg:col-span-5">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex min-h-[56px] items-center justify-between gap-4 py-3 transition-colors hover:text-[var(--accent)]"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      GitHub
                    </p>
                    <p className="truncate font-mono text-sm font-semibold text-[var(--ink-primary)]">
                      {contact.githubLabel}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-sm text-[var(--ink-muted)]"
                  >
                    ↗
                  </span>
                </a>

                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex min-h-[56px] items-center justify-between gap-4 py-3 transition-colors hover:text-[var(--accent)]"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      Facebook
                    </p>
                    <p className="truncate font-mono text-sm font-semibold text-[var(--ink-primary)]">
                      {contact.facebookLabel}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-sm text-[var(--ink-muted)]"
                  >
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Colophon Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] pt-8 pb-24 sm:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="text-sm">
            <span className="font-bold text-[var(--ink-primary)]">{name}</span>
            <span aria-hidden="true" className="mx-2 text-[var(--ink-muted)]">
              ·
            </span>
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">
              {role[locale]}
            </span>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              © 2026 {name}. {ui.footerNote[locale]}
            </p>
          </div>

          <a
            href="#about"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>{ui.backToTop[locale]}</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
