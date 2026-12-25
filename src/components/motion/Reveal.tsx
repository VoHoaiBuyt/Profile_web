'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

export type RevealVariant =
  | 'fade-up'
  | 'scale-in'
  | 'slide-left'
  | 'slide-right';

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  variant?: RevealVariant;
  as?: 'div' | 'section' | 'article' | 'header' | 'aside';
  id?: string;
}

type RevealStyle = CSSProperties & {
  '--reveal-delay'?: string;
  '--reveal-y'?: string;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  variant = 'fade-up',
  as: Tag = 'div',
  id,
}: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  const setRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const node = elementRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  const style: RevealStyle = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-y': `${y}px`,
  };

  return (
    <Tag
      ref={setRef}
      id={id}
      data-variant={variant}
      data-visible={visible ? 'true' : 'false'}
      className={className ? `reveal-item ${className}` : 'reveal-item'}
      style={style}
    >
      {children}
    </Tag>
  );
}
