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
    <Reveal as="header" id={id} y={14} className="scroll-mt-24 mb-10 sm:mb-12">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-semibold tracking-wider text-[#0F6A62] dark:text-teal-400">
          {index}
        </span>
        <span
          aria-hidden="true"
          className="h-px w-6 bg-teal-600/40 dark:bg-teal-400/40"
        />
        <span className="inline-flex items-center rounded-full border border-teal-700/15 bg-teal-600/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0F6A62] dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[2rem] dark:text-slate-100">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
          {subtitle}
        </p>
      ) : null}

      <div
        aria-hidden="true"
        className="mt-6 h-px w-full bg-gradient-to-r from-teal-600/35 via-slate-200 to-transparent dark:from-teal-400/35 dark:via-teal-500/15 dark:to-transparent"
      />
    </Reveal>
  );
}
