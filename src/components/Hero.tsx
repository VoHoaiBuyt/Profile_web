'use client';

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import { ArrowDownRight, GraduationCap, Mail, MapPin } from 'lucide-react';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { useLanguage } from '@/context/LanguageContext';
import { profileData } from '@/data/profile';

const CORE_FOCUS_TAGS = ['LLMs', 'RAG', 'Vector DB', 'FastAPI'] as const;

function heroDelay(ms: number): CSSProperties {
  return { '--hero-delay': `${ms}ms` } as CSSProperties;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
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
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.49-1.46H16.7V4.95A22.7 22.7 0 0 0 14.37 4.8c-2.3 0-3.87 1.4-3.87 3.98V11H7.9v3h2.6v8h3Z" />
    </svg>
  );
}

export function Hero() {
  const { locale } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);

  const cancelPendingFrame = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    pendingCoordsRef.current = null;
  }, []);

  const resetSpotlight = useCallback(() => {
    cancelPendingFrame();
    sectionRef.current?.style.setProperty('--hero-spot-opacity', '0');
  }, [cancelPendingFrame]);

  useEffect(() => {
    return () => {
      cancelPendingFrame();
    };
  }, [cancelPendingFrame]);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') {
      return;
    }

    const el = sectionRef.current;
    if (!el) {
      return;
    }

    const rect = el.getBoundingClientRect();
    pendingCoordsRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    if (rafIdRef.current === null) {
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        const target = sectionRef.current;
        const coords = pendingCoordsRef.current;
        if (!target || !coords) {
          return;
        }
        target.style.setProperty('--hero-x', `${coords.x}px`);
        target.style.setProperty('--hero-y', `${coords.y}px`);
        target.style.setProperty('--hero-spot-opacity', '1');
      });
    }
  }, []);

  const viewProjectsLabel =
    profileData.ui.viewProjects?.[locale] ??
    (locale === 'vi' ? 'Xem dự án' : 'View Projects');
  const contactMeLabel =
    profileData.ui.contactMe?.[locale] ??
    (locale === 'vi' ? 'Liên hệ' : 'Contact');
  const focusLabel = locale === 'vi' ? 'Trọng tâm' : 'Core Focus';
  const periodLabel = locale === 'vi' ? 'Niên khóa' : 'Timeline';
  const gpaLabel = locale === 'vi' ? 'GPA chuyên ngành' : 'Major GPA';
  const educationLabel = locale === 'vi' ? 'Đào tạo' : 'University';

  return (
    <section
      ref={sectionRef}
      id="about"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetSpotlight}
      onPointerCancel={resetSpotlight}
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 dark:border-teal-500/15"
    >
      {/* Subtle coordinate grid & soft teal radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="h-full w-full text-slate-900/[0.045] dark:text-teal-300/[0.055]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="hero-coord-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
              />
              <circle cx="0" cy="0" r="1.2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-coord-grid)" />
        </svg>

        <div
          aria-hidden="true"
          className="hero-spotlight-layer pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 'var(--hero-spot-opacity, 0)',
            maskImage:
              'radial-gradient(300px circle at var(--hero-x, 50%) var(--hero-y, 35%), black 0%, transparent 72%)',
            WebkitMaskImage:
              'radial-gradient(300px circle at var(--hero-x, 50%) var(--hero-y, 35%), black 0%, transparent 72%)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(340px_circle_at_var(--hero-x,50%)_var(--hero-y,35%),rgba(15,106,98,0.10),transparent_70%)] dark:bg-[radial-gradient(340px_circle_at_var(--hero-x,50%)_var(--hero-y,35%),rgba(45,212,191,0.16),transparent_70%)]" />
          <svg
            className="h-full w-full text-[#0F6A62]/30 dark:text-teal-300/35"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="hero-coord-grid-highlight"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 48 0 L 0 0 0 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                />
                <circle cx="0" cy="0" r="1.2" fill="currentColor" />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="url(#hero-coord-grid-highlight)"
            />
          </svg>
        </div>

        <div className="aurora-drift-1 absolute -top-24 right-[-10%] h-[460px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.14),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.16),transparent_68%)]" />
        <div className="aurora-drift-2 absolute -bottom-32 left-[-8%] h-[360px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,106,98,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(15,106,98,0.14),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F8FAFC] to-transparent dark:from-[#070B0E]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary editorial column */}
          <div className="lg:col-span-8">
            <div
              className="hero-enter inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-full border border-slate-200 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-xs backdrop-blur-sm dark:border-teal-500/20 dark:bg-[#0D1418]/85 dark:text-slate-300"
              style={heroDelay(0)}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-3.5 w-3.5 text-[#0F6A62] dark:text-teal-400"
                  aria-hidden="true"
                />
                <span>{profileData.location[locale]}</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-slate-300 sm:inline-block dark:bg-white/15"
              />
              <span className="inline-flex items-center gap-1.5 text-[#0F6A62] dark:text-teal-300">
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-2 w-2 items-center justify-center"
                >
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/70 dark:bg-teal-400/75" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-teal-400" />
                </span>
                <span>{profileData.availability[locale]}</span>
              </span>
            </div>

            <h1
              className="hero-enter mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] dark:text-slate-50"
              style={heroDelay(70)}
            >
              {profileData.name}
            </h1>

            <p
              className="hero-enter mt-3 flex items-center gap-2 font-mono text-base font-medium text-[#0F6A62] sm:text-lg dark:text-teal-300"
              style={heroDelay(130)}
            >
              <span
                aria-hidden="true"
                className="text-teal-600/60 dark:text-teal-500/80"
              >
                &gt;_
              </span>
              <span className="inline-flex items-center gap-1">
                <span>{profileData.role[locale]}</span>
                <span
                  aria-hidden="true"
                  className="terminal-cursor inline-block h-[1.05em] w-[2px] rounded-[1px] bg-[#0F6A62] align-middle dark:bg-teal-300"
                />
              </span>
            </p>

            <p
              className="hero-enter mt-5 max-w-2xl text-base font-medium leading-snug text-slate-800 sm:text-lg dark:text-slate-200"
              style={heroDelay(190)}
            >
              {profileData.tagline[locale]}
            </p>

            <p
              className="hero-enter mt-4 max-w-2xl text-sm leading-[1.75] text-slate-600 sm:text-[15px] dark:text-slate-300/90"
              style={heroDelay(250)}
            >
              {profileData.objective[locale]}
            </p>

            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-3"
              style={heroDelay(310)}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#0F6A62] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#0c564f] hover:shadow-md hover:shadow-teal-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:bg-teal-500 dark:text-[#041214] dark:hover:bg-teal-400 dark:hover:shadow-teal-500/20 dark:focus-visible:ring-offset-[#070B0E]"
              >
                <span>{viewProjectsLabel}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-[1px] hover:border-teal-600/50 hover:text-[#0F6A62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:text-teal-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{contactMeLabel}</span>
              </a>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-6 w-px bg-slate-200 sm:inline-block dark:bg-white/10"
              />

              <div className="flex items-center gap-2">
                <a
                  href={profileData.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-200 hover:bg-white/80 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-slate-400 dark:hover:border-white/10 dark:hover:bg-white/5 dark:hover:text-teal-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.contact.facebookUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Facebook"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-200 hover:bg-white/80 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-slate-400 dark:hover:border-white/10 dark:hover:bg-white/5 dark:hover:text-teal-300"
                >
                  <FacebookIcon className="h-4 w-4" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right monogram & key facts card */}
          <aside className="hero-enter lg:col-span-4" style={heroDelay(180)}>
            <SpotlightCard
              as="div"
              className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-sm dark:border-teal-500/20 dark:bg-[#0D1418]/85"
            >
              <div className="relative z-[3]">
                <div className="flex items-center gap-4">
                  <div className="monogram-border-sheen shrink-0 rounded-2xl p-[1.5px]">
                    <div className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-[#F8FAFC] dark:bg-[#070B0E]">
                      <span className="font-mono text-xl font-bold tracking-wider text-[#0F6A62] dark:text-teal-300">
                        {profileData.monogram}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0F6A62] dark:text-teal-400">
                      {focusLabel}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {profileData.role[locale]}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {profileData.education.period}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {CORE_FOCUS_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md border border-teal-700/15 bg-teal-600/[0.06] px-2.5 py-1 font-mono text-xs font-medium text-[#0F6A62] dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="my-5 h-px w-full bg-slate-200/80 dark:bg-white/10"
                />

                <dl className="space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <GraduationCap
                        className="h-3.5 w-3.5 shrink-0 text-[#0F6A62] dark:text-teal-400"
                        aria-hidden="true"
                      />
                      <span>{educationLabel}</span>
                    </dt>
                    <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                      {profileData.education.school[locale]}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500 dark:text-slate-400">
                      {periodLabel}
                    </dt>
                    <dd className="font-mono font-medium text-slate-800 dark:text-slate-200">
                      {profileData.education.period}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500 dark:text-slate-400">
                      {gpaLabel}
                    </dt>
                    <dd className="inline-flex items-center rounded-md border border-teal-700/15 bg-teal-600/[0.07] px-2 py-0.5 font-mono text-xs font-semibold text-[#0F6A62] dark:border-teal-400/25 dark:bg-teal-400/10 dark:text-teal-300">
                      {profileData.education.majorGpaValue}
                    </dd>
                  </div>
                </dl>
              </div>
            </SpotlightCard>
          </aside>
        </div>
      </div>
    </section>
  );
}
