'use client';

import { Reveal } from '@/components/motion/Reveal';

export interface SectionHeaderProps {
  id?: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({
  id,
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <Reveal
      as="header"
      id={id}
      y={14}
      className="scroll-mt-24 mb-10 sm:mb-12"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center justify-center rounded-md border border-violet-600/20 bg-violet-600/[0.08] px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-violet-700 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-300">
          {index}
        </span>
        <span
          aria-hidden="true"
          className="h-px w-5 bg-gradient-to-r from-violet-500/60 to-cyan-500/60"
        />
        <span className="inline-flex items-center rounded-full border border-cyan-700/20 bg-cyan-600/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-800 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-3.5 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[2.125rem] dark:text-slate-50">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
          {subtitle}
        </p>
      ) : null}

      <div
        aria-hidden="true"
        className="mt-6 h-px w-full bg-gradient-to-r from-violet-500/45 via-cyan-400/25 to-transparent dark:from-violet-400/45 dark:via-cyan-400/20"
      />
    </Reveal>
  );
}
