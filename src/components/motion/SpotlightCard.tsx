'use client';

import {
  useCallback,
  useEffect,
  useRef,
  type HTMLAttributes,
  type PointerEvent,
} from 'react';

export type SpotlightAccent = 'violet' | 'cyan' | 'emerald';

export interface SpotlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div' | 'aside';
  interactive?: boolean;
  accent?: SpotlightAccent;
  tilt?: boolean;
}

const MAX_TILT_DEG = 2.5;

export function SpotlightCard({
  as: Tag = 'div',
  interactive = true,
  accent = 'violet',
  tilt = false,
  className,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  children,
  ...rest
}: SpotlightCardProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const pendingCoordsRef = useRef<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  const setRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;
  }, []);

  const cancelPendingFrame = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    pendingCoordsRef.current = null;
  }, []);

  const resetSpotlight = useCallback(() => {
    cancelPendingFrame();
    const el = elementRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (tilt) {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    }
  }, [cancelPendingFrame, tilt]);

  useEffect(() => {
    if (!interactive) {
      resetSpotlight();
    }
  }, [interactive, resetSpotlight]);

  useEffect(() => {
    return () => {
      cancelPendingFrame();
    };
  }, [cancelPendingFrame]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      onPointerMove?.(event);

      if (!interactive || event.pointerType !== 'mouse') {
        return;
      }

      const el = elementRef.current;
      if (!el) {
        return;
      }

      const rect = el.getBoundingClientRect();
      pendingCoordsRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        width: rect.width,
        height: rect.height,
      };

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null;
          const target = elementRef.current;
          const coords = pendingCoordsRef.current;
          if (!target || !coords) {
            return;
          }
          target.style.setProperty('--spot-x', `${coords.x}px`);
          target.style.setProperty('--spot-y', `${coords.y}px`);
          target.style.setProperty('--spot-opacity', '1');

          if (tilt && coords.width > 0 && coords.height > 0) {
            const normX = (coords.x / coords.width - 0.5) * 2;
            const normY = (coords.y / coords.height - 0.5) * 2;
            const tiltX = (-normY * MAX_TILT_DEG).toFixed(2);
            const tiltY = (normX * MAX_TILT_DEG).toFixed(2);
            target.style.setProperty('--tilt-x', `${tiltX}deg`);
            target.style.setProperty('--tilt-y', `${tiltY}deg`);
          }
        });
      }
    },
    [interactive, onPointerMove, tilt]
  );

  const handlePointerLeave = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      onPointerLeave?.(event);
      resetSpotlight();
    },
    [onPointerLeave, resetSpotlight]
  );

  const handlePointerCancel = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      onPointerCancel?.(event);
      resetSpotlight();
    },
    [onPointerCancel, resetSpotlight]
  );

  return (
    <Tag
      {...rest}
      ref={setRef}
      data-accent={accent}
      data-tilt={tilt ? 'true' : 'false'}
      className={className ? `spotlight-card ${className}` : 'spotlight-card'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerCancel}
    >
      {children}
    </Tag>
  );
}
