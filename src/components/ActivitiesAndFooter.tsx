'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Heart,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { Reveal } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.749 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6h1.6V4.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2Z" />
    </svg>
  );
}

export function ActivitiesAndFooter() {
  const { locale } = useLanguage();
  const { ui, activities, interests, contact, location, monogram, name, role } =
    profileData;
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } catch {
        setCopied(false);
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <>
      <section id="activities" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            eyebrow={ui.activitiesEyebrow[locale]}
            title={ui.activitiesTitle[locale]}
          />

          <div className="grid gap-6 md:grid-cols-2">
            {activities.map((activity, idx) => {
              const isCyan = idx % 2 === 0;
              return (
                <Reveal
                  key={activity.title.en}
                  delay={idx * 100}
                  variant={isCyan ? 'slide-left' : 'slide-right'}
                  className="h-full"
                >
                  <SpotlightCard
                    as="article"
                    accent={isCyan ? 'cyan' : 'violet'}
                    className={`flex h-full flex-col rounded-2xl border border-slate-900/10 bg-[var(--bg-surface)] p-6 dark:bg-[#0B1020]/90 ${
                      isCyan
                        ? 'hover:border-cyan-600/40 dark:border-cyan-400/20 dark:hover:border-cyan-400/45'
                        : 'hover:border-violet-500/40 dark:border-violet-400/20 dark:hover:border-violet-400/45'
                    }`}
                  >
                    <div className="relative z-[3] flex flex-1 flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                            isCyan
                              ? 'border-cyan-700/20 bg-cyan-600/[0.08] text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-200'
                              : 'border-violet-600/20 bg-violet-600/[0.08] text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200'
                          }`}
                        >
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          {activity.role[locale]}
                        </span>
                        <span className="rounded-full border border-slate-900/10 bg-[var(--bg-surface-inset)] px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                          {activity.year}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-slate-900 dark:text-slate-50">
                        {activity.title[locale]}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {activity.description[locale]}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={160} variant="scale-in">
            <SpotlightCard
              as="div"
              accent="violet"
              className="mt-6 rounded-2xl border border-slate-900/10 bg-gradient-to-r from-violet-600/[0.04] via-[var(--bg-surface)] to-cyan-600/[0.04] p-5 hover:border-violet-500/35 sm:p-6 dark:border-violet-400/20 dark:from-violet-500/[0.08] dark:via-[#0B1020]/90 dark:to-cyan-500/[0.08] dark:hover:border-violet-400/40"
            >
              <div className="relative z-[3] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.interestsTitle[locale]}</span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {interests.map((interest) => (
                    <span
                      key={interest.en}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-200 hover:border-violet-500/40 hover:text-violet-700 sm:text-[13px] dark:border-white/10 dark:bg-[#0B1020]/90 dark:text-slate-200 dark:hover:border-cyan-400/45 dark:hover:text-cyan-200"
                    >
                      <Sparkles
                        className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400"
                        aria-hidden="true"
                      />
                      {interest[locale]}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            index="06"
            eyebrow={ui.contactEyebrow[locale]}
            title={ui.contactTitle[locale]}
            subtitle={ui.contactSubtitle[locale]}
          />

          <Reveal delay={60} variant="scale-in">
            <SpotlightCard
              as="div"
              accent="violet"
              className="overflow-hidden rounded-3xl border border-slate-900/10 bg-[var(--bg-surface)] p-6 hover:border-violet-500/45 sm:p-8 lg:p-10 dark:border-violet-400/25 dark:bg-[#0B1020]/90 dark:hover:border-violet-400/50"
            >
              {/* Subtle internal aurora corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, var(--accent-glow-1), transparent 70%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, var(--accent-glow-2), transparent 70%)',
                }}
              />

              <div className="relative z-[3] grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email</span>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all font-mono text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-violet-700 sm:text-2xl dark:text-slate-50 dark:hover:text-cyan-300"
                    >
                      {contact.email}
                    </a>

                    <MagneticButton strength={0.18} maxOffset={5}>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={
                          copied ? ui.emailCopied[locale] : ui.copyEmail[locale]
                        }
                        className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                          copied
                            ? 'border-emerald-600/40 bg-emerald-600/10 text-emerald-700 dark:border-emerald-400/45 dark:bg-emerald-500/15 dark:text-emerald-300'
                            : 'border-slate-900/12 bg-[var(--bg-surface-inset)] text-slate-800 hover:border-violet-500/45 hover:text-violet-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{ui.emailCopied[locale]}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{ui.copyEmail[locale]}</span>
                          </>
                        )}
                      </button>
                    </MagneticButton>
                    <span
                      role="status"
                      aria-live="polite"
                      className="sr-only"
                    >
                      {copied ? ui.emailCopied[locale] : ''}
                    </span>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{location[locale]}</span>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-[var(--bg-surface-inset)]/85 px-4 py-3.5 transition-all duration-200 hover:border-violet-500/45 hover:bg-violet-600/[0.06] dark:border-white/10 dark:hover:border-violet-400/45 dark:hover:bg-violet-500/10"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-slate-900 transition-colors group-hover:border-violet-500/30 group-hover:text-violet-700 dark:border-white/10 dark:bg-[#0B1020] dark:text-slate-100 dark:group-hover:border-violet-400/35 dark:group-hover:text-violet-300">
                        <GitHubIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          GitHub
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {contact.githubLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-700 dark:group-hover:text-violet-300"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={contact.facebookUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-[var(--bg-surface-inset)]/85 px-4 py-3.5 transition-all duration-200 hover:border-cyan-600/45 hover:bg-cyan-600/[0.06] dark:border-white/10 dark:hover:border-cyan-400/45 dark:hover:bg-cyan-500/10"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-slate-900 transition-colors group-hover:border-cyan-600/30 group-hover:text-cyan-800 dark:border-white/10 dark:bg-[#0B1020] dark:text-slate-100 dark:group-hover:border-cyan-400/35 dark:group-hover:text-cyan-300">
                        <FacebookIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Facebook
                        </p>
                        <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {contact.facebookLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-800 dark:group-hover:text-cyan-300"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-inset)]/60 pt-10 pb-24 sm:pb-20 dark:bg-[#05070E]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 font-mono text-xs font-extrabold tracking-wider text-white shadow-sm shadow-violet-600/20">
              {monogram}
            </span>
            <div className="text-sm">
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {name}
              </span>
              <span className="mx-2 text-slate-400 dark:text-slate-600">—</span>
              <span className="font-mono text-xs font-semibold text-violet-700 dark:text-cyan-300">
                {role[locale]}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex flex-col gap-0.5 text-xs text-slate-500 sm:items-end dark:text-slate-400">
              <p className="font-mono">© 2026 {name}</p>
              <p>{ui.footerNote[locale]}</p>
            </div>

            <a
              href="#about"
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-900/10 bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-violet-500/45 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:text-slate-200 dark:hover:border-cyan-400/45 dark:hover:text-cyan-300"
            >
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>{ui.backToTop?.[locale] ?? 'Back to top'}</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
