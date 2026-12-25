'use client';

import { useEffect, useRef, useState } from 'react';

export interface AnimatedMetricProps {
  value: number;
  decimals?: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedMetric({
  value,
  decimals = 2,
  durationMs = 700,
  prefix = '',
  suffix = '',
  className,
}: AnimatedMetricProps) {
  const finalFormatted = value.toFixed(decimals);
  const [display, setDisplay] = useState<string>(finalFormatted);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimatedRef.current) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setDisplay(finalFormatted);
      hasAnimatedRef.current = true;
      return;
    }

    let rafId: number | null = null;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = value * eased;
        setDisplay(progress >= 1 ? finalFormatted : current.toFixed(decimals));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            startAnimation();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [decimals, durationMs, finalFormatted, value]);

  return (
    <span
      ref={ref}
      className={className ? `tabular-nums ${className}` : 'tabular-nums'}
    >
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
