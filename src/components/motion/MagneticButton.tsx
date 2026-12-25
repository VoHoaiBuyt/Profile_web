'use client';

import {
  useCallback,
  useEffect,
  useRef,
  type PointerEvent,
  type ReactNode,
} from 'react';

export interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'span';
  strength?: number;
  maxOffset?: number;
}

function clamp(val: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, val));
}

export function MagneticButton({
  children,
  className,
  as: Tag = 'div',
  strength = 0.2,
  maxOffset = 6,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedRef.current = mq.matches;
    const onChange = (event: MediaQueryListEvent) => {
      reducedRef.current = event.matches;
      if (event.matches && ref.current) {
        ref.current.style.transform = 'translate3d(0, 0, 0)';
      }
    };
    mq.addEventListener?.('change', onChange);
    return () => {
      mq.removeEventListener?.('change', onChange);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const setNode = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);

  const reset = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  }, []);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse' || reducedRef.current) {
        return;
      }
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const offsetX = clamp(
        (event.clientX - (rect.left + rect.width / 2)) * strength,
        maxOffset
      );
      const offsetY = clamp(
        (event.clientY - (rect.top + rect.height / 2)) * strength,
        maxOffset
      );

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (ref.current) {
          ref.current.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`;
        }
      });
    },
    [maxOffset, strength]
  );

  return (
    <Tag
      ref={setNode}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      className={
        className
          ? `inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${className}`
          : 'inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none'
      }
    >
      {children}
    </Tag>
  );
}
