'use client';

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
    <header
      id={id}
      className="scroll-mt-24 mb-10 border-t border-[var(--border-hairline)] pt-7 sm:mb-12 sm:pt-8"
    >
      <div className="grid gap-4 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
              {index}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[var(--accent)]"
            />
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              {eyebrow}
            </span>
          </div>
          <h2 className="mt-3 text-balance text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)]">
            {title}
          </h2>
        </div>

        {subtitle ? (
          <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-5 md:justify-self-end md:text-left sm:text-[15px]">
            {subtitle}
          </p>
        ) : null}
      </div>
    </header>
  );
}
