'use client';

import {
  useCallback,
  useEffect,
  useRef,
  type HTMLAttributes,
  type PointerEvent,
} from 'react';

export interface SpotlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div' | 'aside';
  interactive?: boolean;
}

export function SpotlightCard({
  as: Tag = 'div',
  interactive = true,
  className,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  children,
  ...rest
}: SpotlightCardProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);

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
    elementRef.current?.style.setProperty('--spot-opacity', '0');
  }, [cancelPendingFrame]);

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
        });
      }
    },
    [interactive, onPointerMove],
  );

  const handlePointerLeave = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      onPointerLeave?.(event);
      resetSpotlight();
    },
    [onPointerLeave, resetSpotlight],
  );

  const handlePointerCancel = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      onPointerCancel?.(event);
      resetSpotlight();
    },
    [onPointerCancel, resetSpotlight],
  );

  return (
    <Tag
      {...rest}
      ref={setRef}
      className={className ? `spotlight-card ${className}` : 'spotlight-card'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerCancel}
    >
      {children}
    </Tag>
  );
}
