'use client';

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import { ArrowDownRight, GraduationCap, Mail, MapPin } from 'lucide-react';
import { AnimatedMetric } from '@/components/motion/AnimatedMetric';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { RagPipelineDiagram } from '@/components/RagPipelineDiagram';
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
  const gpaLabel = locale === 'vi' ? 'GPA chuyên ngành' : 'Major GPA';
  const ntuLabel = locale === 'vi' ? 'Đào tạo' : 'University';
  const researchMetricLabel =
    locale === 'vi' ? 'NCKH F1-score' : 'Research F1-score';
  const periodLabel = locale === 'vi' ? 'Niên khóa' : 'Timeline';

  return (
    <section
      ref={sectionRef}
      id="about"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetSpotlight}
      onPointerCancel={resetSpotlight}
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Atmospheric aurora mesh + coordinate dot grid + pointer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="h-full w-full text-slate-900/[0.045] dark:text-violet-300/[0.07]"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            maskImage:
              'radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)',
          }}
        >
          <defs>
            <pattern
              id="hero-dot-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dot-grid)" />
        </svg>

        {/* Pointer-tracking dual-tint spotlight */}
        <div
          aria-hidden="true"
          className="hero-spotlight-layer pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 'var(--hero-spot-opacity, 0)',
            maskImage:
              'radial-gradient(320px circle at var(--hero-x, 50%) var(--hero-y, 35%), black 0%, transparent 72%)',
            WebkitMaskImage:
              'radial-gradient(320px circle at var(--hero-x, 50%) var(--hero-y, 35%), black 0%, transparent 72%)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(360px_circle_at_var(--hero-x,50%)_var(--hero-y,35%),rgba(109,40,217,0.12),transparent_68%)] dark:bg-[radial-gradient(360px_circle_at_var(--hero-x,50%)_var(--hero-y,35%),rgba(167,139,250,0.2),transparent_68%)]" />
          <svg
            className="h-full w-full text-violet-600/35 dark:text-cyan-300/40"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="hero-dot-grid-highlight"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1.5" cy="1.5" r="1.4" fill="currentColor" />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="url(#hero-dot-grid-highlight)"
            />
          </svg>
        </div>

        {/* Multi-orb ambient aurora */}
        <div
          className="aurora-mesh-1 absolute -top-28 right-[-8%] h-[520px] w-[640px] rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--accent-glow-1), transparent 68%)',
          }}
        />
        <div
          className="aurora-mesh-2 absolute -bottom-28 left-[-10%] h-[420px] w-[540px] rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--accent-glow-2), transparent 70%)',
          }}
        />
        <div
          className="aurora-mesh-3 absolute top-1/3 left-1/3 h-[340px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--accent-glow-3), transparent 70%)',
          }}
        />

        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 columns: Editorial Lockup, CTAs, 3-metric Bento Strip */}
          <div className="lg:col-span-7">
            <div
              className="hero-enter inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-full border border-slate-900/10 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-md dark:border-violet-400/20 dark:bg-[#0B1020]/80 dark:text-slate-200"
              style={heroDelay(0)}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-3.5 w-3.5 text-violet-700 dark:text-cyan-400"
                  aria-hidden="true"
                />
                <span>{profileData.location[locale]}</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-slate-300 sm:inline-block dark:bg-white/15"
              />
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-2 w-2 items-center justify-center"
                >
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500/70 dark:bg-emerald-400/75" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                </span>
                <span>{profileData.availability[locale]}</span>
              </span>
            </div>

            <h1
              className="hero-enter heading-gradient mt-6 text-balance text-[clamp(2.5rem,5.2vw,4.25rem)] font-extrabold leading-[1.06] tracking-[-0.03em]"
              style={heroDelay(70)}
            >
              {profileData.name}
            </h1>

            <div
              className="hero-enter mt-4 flex flex-wrap items-center gap-3"
              style={heroDelay(130)}
            >
              <p className="inline-flex items-center gap-2 font-mono text-base font-semibold text-violet-700 sm:text-lg dark:text-cyan-300">
                <span
                  aria-hidden="true"
                  className="text-violet-500/70 dark:text-violet-400/80"
                >
                  &gt;_
                </span>
                <span className="inline-flex items-center gap-1">
                  <span>{profileData.role[locale]}</span>
                  <span
                    aria-hidden="true"
                    className="terminal-cursor inline-block h-[1.05em] w-[2px] rounded-[1px] bg-violet-700 align-middle dark:bg-cyan-300"
                  />
                </span>
              </p>
              <span className="inline-flex items-center rounded-md border border-cyan-700/20 bg-cyan-600/[0.07] px-2 py-0.5 font-mono text-[11px] font-medium text-cyan-800 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-200">
                LLMs · RAG · ML
              </span>
            </div>

            <p
              className="hero-enter mt-5 max-w-2xl text-base font-semibold leading-snug text-slate-900 sm:text-lg dark:text-slate-100"
              style={heroDelay(190)}
            >
              {profileData.tagline[locale]}
            </p>

            <p
              className="hero-enter mt-3.5 max-w-2xl text-sm leading-[1.75] text-slate-600 sm:text-[15px] dark:text-slate-300"
              style={heroDelay(250)}
            >
              {profileData.objective[locale]}
            </p>

            <div
              className="hero-enter mt-7 flex flex-wrap items-center gap-3"
              style={heroDelay(310)}
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="btn-shimmer group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition-all duration-200 hover:shadow-lg hover:shadow-violet-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:shadow-violet-500/25 dark:focus-visible:ring-offset-[#05070E]"
                >
                  <span>{viewProjectsLabel}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>

              <a
                href="#contact"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-900/12 bg-white/85 px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-[1px] hover:border-violet-500/45 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{contactMeLabel}</span>
              </a>

              <span
                aria-hidden="true"
                className="mx-1 hidden h-6 w-px bg-slate-300/80 sm:inline-block dark:bg-white/15"
              />

              <div className="flex items-center gap-1.5">
                <a
                  href={profileData.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-transparent px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-900/10 hover:bg-white/80 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/[0.05] dark:hover:text-cyan-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.contact.facebookUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Facebook"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-transparent px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-900/10 hover:bg-white/80 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/[0.05] dark:hover:text-cyan-300"
                >
                  <FacebookIcon className="h-4 w-4" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            {/* Compact 3-metric Bento Strip */}
            <dl
              className="hero-enter mt-9 grid grid-cols-3 gap-2.5 sm:gap-3"
              style={heroDelay(370)}
            >
              <div className="rounded-xl border border-slate-900/[0.08] bg-white/80 p-3 shadow-xs backdrop-blur-sm dark:border-white/10 dark:bg-[#0B1020]/80 sm:p-3.5">
                <dt className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {researchMetricLabel}
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tracking-tight text-violet-700 sm:text-2xl dark:text-violet-300">
                  <AnimatedMetric value={0.84} decimals={2} />
                </dd>
              </div>
              <div className="rounded-xl border border-slate-900/[0.08] bg-white/80 p-3 shadow-xs backdrop-blur-sm dark:border-white/10 dark:bg-[#0B1020]/80 sm:p-3.5">
                <dt className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {gpaLabel}
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tracking-tight text-cyan-800 sm:text-2xl dark:text-cyan-300">
                  <AnimatedMetric value={3.1} decimals={1} />
                  <span className="ml-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    /4.0
                  </span>
                </dd>
              </div>
              <div className="rounded-xl border border-slate-900/[0.08] bg-white/80 p-3 shadow-xs backdrop-blur-sm dark:border-white/10 dark:bg-[#0B1020]/80 sm:p-3.5">
                <dt className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {periodLabel}
                </dt>
                <dd className="mt-1 font-mono text-base font-bold tracking-tight text-emerald-700 sm:text-xl dark:text-emerald-300">
                  2023–27
                </dd>
              </div>
            </dl>
          </div>

          {/* Right 5 columns: Layered Bento Identity + Interactive RAG Diagram */}
          <aside
            className="hero-enter space-y-3 lg:col-span-5"
            style={heroDelay(180)}
          >
            <SpotlightCard
              as="div"
              accent="violet"
              tilt
              className="rounded-2xl border border-slate-900/10 bg-white/88 p-5 backdrop-blur-md dark:border-violet-400/20 dark:bg-[#0B1020]/88 sm:p-6"
            >
              <div className="relative z-[3]">
                <div className="flex items-center gap-4">
                  <div className="monogram-border-sheen shrink-0 rounded-2xl p-[1.5px]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-[var(--bg-surface)] dark:bg-[#05070E]">
                      <span className="bg-gradient-to-br from-violet-700 via-indigo-600 to-cyan-600 bg-clip-text font-mono text-xl font-extrabold tracking-wider text-transparent dark:from-violet-300 dark:via-indigo-300 dark:to-cyan-300">
                        {profileData.monogram}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">
                        {profileData.role[locale]}
                      </p>
                      <span className="rounded-full border border-emerald-600/25 bg-emerald-600/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                        NTU
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
                      {profileData.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {profileData.education.major[locale]}
                    </p>
                  </div>
                </div>

                <RagPipelineDiagram />
              </div>
            </SpotlightCard>

            {/* Bottom 2-col Mini Bento Row */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <SpotlightCard
                as="div"
                accent="cyan"
                className="rounded-2xl border border-slate-900/10 bg-white/85 p-4 backdrop-blur-md dark:border-cyan-400/20 dark:bg-[#0B1020]/85"
              >
                <div className="relative z-[3]">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-800 dark:text-cyan-300">
                    {focusLabel}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {CORE_FOCUS_TAGS.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md border border-cyan-700/20 bg-cyan-600/[0.07] px-2 py-0.5 font-mono text-[11px] font-medium text-cyan-800 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard
                as="div"
                accent="emerald"
                className="rounded-2xl border border-slate-900/10 bg-white/85 p-4 backdrop-blur-md dark:border-emerald-400/20 dark:bg-[#0B1020]/85"
              >
                <div className="relative z-[3] flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                      <GraduationCap
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      {ntuLabel}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                      {profileData.education.majorGpaValue}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {profileData.education.school[locale]}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 via-cyan-500 to-emerald-500"
                      style={{ width: '77.5%' }}
                    />
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
