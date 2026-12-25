'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Heart,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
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
            {activities.map((activity, idx) => (
              <Reveal
                key={activity.title.en}
                delay={idx * 100}
                className="h-full"
              >
                <SpotlightCard
                  as="article"
                  className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-teal-600/35 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
                >
                  <div className="relative z-[3] flex flex-1 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-700/20 bg-teal-50 px-3 py-1 text-xs font-medium text-[#0F6A62] dark:border-teal-400/25 dark:bg-teal-500/10 dark:text-[#2DD4BF]">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        {activity.role[locale]}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-teal-500/15 dark:bg-[#091014] dark:text-slate-300">
                        {activity.year}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-slate-900 dark:text-slate-100">
                      {activity.title[locale]}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {activity.description[locale]}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160}>
            <SpotlightCard
              as="div"
              className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:border-teal-600/35 sm:p-6 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
            >
              <div className="relative z-[3] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0F6A62] dark:text-[#2DD4BF]">
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.interestsTitle[locale]}</span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {interests.map((interest) => (
                    <span
                      key={interest.en}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 sm:text-[13px] dark:border-teal-500/20 dark:bg-[#091014] dark:text-slate-200"
                    >
                      <Sparkles
                        className="h-3.5 w-3.5 text-[#0F6A62] dark:text-[#2DD4BF]"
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

          <Reveal delay={60}>
            <SpotlightCard
              as="div"
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-teal-600/35 sm:p-8 dark:border-teal-500/15 dark:bg-[#0D1418]/90 dark:shadow-none dark:hover:border-teal-400/35"
            >
              <div className="relative z-[3] grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0F6A62] dark:text-[#2DD4BF]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email</span>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all font-mono text-lg font-semibold tracking-tight text-slate-900 transition-colors hover:text-[#0F6A62] sm:text-2xl dark:text-slate-100 dark:hover:text-[#2DD4BF]"
                    >
                      {contact.email}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? ui.emailCopied[locale] : ui.copyEmail[locale]}
                      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                        copied
                          ? 'border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-600/40 hover:text-[#0F6A62] dark:border-teal-500/25 dark:bg-[#091014] dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:text-[#2DD4BF]'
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
                  </div>

                  <div className="mt-4 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#0F6A62] dark:text-[#14B8A6]"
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
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/75 px-4 py-3.5 transition-all duration-200 hover:border-teal-600/40 hover:bg-teal-50/50 dark:border-teal-500/15 dark:bg-[#091014] dark:hover:border-teal-400/40 dark:hover:bg-teal-500/10"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 dark:border-teal-500/20 dark:bg-[#0D1418] dark:text-slate-100">
                        <GitHubIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          GitHub
                        </p>
                        <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                          {contact.githubLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F6A62] dark:group-hover:text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={contact.facebookUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/75 px-4 py-3.5 transition-all duration-200 hover:border-teal-600/40 hover:bg-teal-50/50 dark:border-teal-500/15 dark:bg-[#091014] dark:hover:border-teal-400/40 dark:hover:bg-teal-500/10"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 dark:border-teal-500/20 dark:bg-[#0D1418] dark:text-slate-100">
                        <FacebookIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Facebook
                        </p>
                        <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                          {contact.facebookLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F6A62] dark:group-hover:text-[#2DD4BF]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-slate-200/90 bg-slate-50/60 pt-10 pb-24 sm:pb-20 dark:border-teal-500/15 dark:bg-[#070B0E]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F6A62] font-mono text-xs font-semibold tracking-wider text-white">
              {monogram}
            </span>
            <div className="text-sm">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {name}
              </span>
              <span className="mx-2 text-slate-400 dark:text-slate-600">—</span>
              <span className="font-mono text-xs text-[#0F6A62] dark:text-[#2DD4BF]">
                {role[locale]}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-500 sm:items-end dark:text-slate-400">
            <p className="font-mono">© 2026 {name}</p>
            <p>{ui.footerNote[locale]}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
