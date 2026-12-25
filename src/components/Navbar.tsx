'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { profileData } from '@/data/profile';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const { toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const desktopNavRef = useRef<HTMLElement | null>(null);
  const navLinkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const scrolledRef = useRef(false);
  const activeIdRef = useRef(activeId);

  const updatePill = useCallback((id: string) => {
    const el = navLinkRefs.current.get(id);
    if (!el || el.offsetWidth === 0) return;
    const left = el.offsetLeft;
    const width = el.offsetWidth;
    setPill((prev) =>
      prev.ready && prev.left === left && prev.width === width
        ? prev
        : { left, width, ready: true }
    );
  }, []);

  useIsomorphicLayoutEffect(() => {
    activeIdRef.current = activeId;
    updatePill(activeId);
  }, [activeId, locale, updatePill]);

  useEffect(() => {
    const nav = desktopNavRef.current;
    if (!nav) return;

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (!cancelled) {
          updatePill(activeIdRef.current);
        }
      });
      resizeObserver.observe(nav);
    }

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) {
            updatePill(activeIdRef.current);
          }
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
    };
  }, [updatePill]);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextScrolled = scrollTop > 20;
      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (scrollTop < 80) {
        setActiveId((prev) => (prev === 'about' ? prev : 'about'));
      } else if (
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId((prev) => (prev === 'contact' ? prev : 'contact'));
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const sectionIds = profileData.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 80) {
          setActiveId((prev) => (prev === 'about' ? prev : 'about'));
          return;
        }
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40
        ) {
          setActiveId((prev) => (prev === 'contact' ? prev : 'contact'));
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const nextId = visible[0]?.target.id;
        if (nextId) {
          setActiveId((prev) => (prev === nextId ? prev : nextId));
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const switchLangLabel =
    profileData.ui.switchLang?.[locale] ?? 'Switch language';
  const switchThemeLabel =
    profileData.ui.switchTheme?.[locale] ?? 'Toggle color theme';
  const openMenuLabel = profileData.ui.openMenu?.[locale] ?? 'Open menu';
  const closeMenuLabel = profileData.ui.closeMenu?.[locale] ?? 'Close menu';

  return (
    <header
      className={`sticky top-0 z-50 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        scrolled ? 'px-3 pt-2.5 sm:px-4 sm:pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden backdrop-blur-xl transition-[max-width,border-radius,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled
            ? 'max-w-5xl rounded-2xl border border-slate-900/10 bg-white/85 shadow-[var(--shadow-dock)] dark:border-violet-400/20 dark:bg-[#0B1020]/85'
            : 'max-w-full rounded-none border-b border-slate-900/[0.07] bg-[var(--bg-glass)] dark:border-white/10'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 font-mono text-xs font-extrabold tracking-wider text-white shadow-sm shadow-violet-500/25 ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-[1.05]">
              {profileData.monogram}
            </span>
            <span className="whitespace-nowrap text-sm font-bold tracking-tight text-slate-900 transition-colors group-hover:text-violet-700 dark:text-slate-100 dark:group-hover:text-violet-300">
              {profileData.name}
            </span>
          </a>

          <nav
            ref={desktopNavRef}
            aria-label="Primary"
            className="relative hidden items-center gap-0.5 rounded-full border border-slate-900/[0.08] bg-slate-100/75 p-1 lg:flex dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-violet-600 shadow-sm shadow-violet-600/25 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-violet-500/25 dark:shadow-none dark:ring-1 dark:ring-violet-400/40"
              style={{
                transform: `translate3d(${pill.left}px, 0, 0)`,
                width: `${pill.width}px`,
                opacity: pill.ready ? 1 : 0,
              }}
            />
            {profileData.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    if (el) {
                      navLinkRefs.current.set(item.id, el);
                    } else {
                      navLinkRefs.current.delete(item.id);
                    }
                  }}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`relative z-10 cursor-pointer rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    isActive
                      ? pill.ready
                        ? 'text-white dark:text-violet-100'
                        : 'bg-violet-600 text-white dark:bg-violet-500/25 dark:text-violet-100'
                      : 'text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-slate-100'
                  }`}
                >
                  {item.label[locale]}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label={switchLangLabel}
              className="relative inline-flex items-center rounded-xl border border-slate-900/10 bg-slate-100/80 p-0.5 font-mono text-[11px] font-semibold dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-8 rounded-[9px] bg-violet-600 shadow-xs transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-violet-500/30 dark:ring-1 dark:ring-violet-400/40 ${
                  locale === 'en' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              <button
                type="button"
                onClick={() => setLocale('vi')}
                aria-pressed={locale === 'vi'}
                className={`relative z-10 inline-flex h-7 w-8 cursor-pointer items-center justify-center rounded-[9px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  locale === 'vi'
                    ? 'text-white dark:text-violet-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`relative z-10 inline-flex h-7 w-8 cursor-pointer items-center justify-center rounded-[9px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  locale === 'en'
                    ? 'text-white dark:text-violet-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={switchThemeLabel}
              title={switchThemeLabel}
              className="group inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-900/10 bg-white/80 text-slate-700 transition-[color,border-color,transform] duration-200 hover:border-violet-500/45 hover:text-violet-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 motion-reduce:transition-none dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/45 dark:hover:text-cyan-300"
            >
              <Sun
                className="hidden h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 group-hover:scale-110 motion-reduce:transition-none dark:block"
                aria-hidden="true"
              />
              <Moon
                className="block h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none dark:hidden"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? closeMenuLabel : openMenuLabel}
              className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-900/10 bg-white/80 text-slate-700 transition-[color,border-color,transform] duration-200 hover:border-violet-500/45 hover:text-violet-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 motion-reduce:transition-none lg:hidden dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/45 dark:hover:text-cyan-300"
            >
              <Menu
                className={`h-4 w-4 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  mobileMenuOpen
                    ? 'scale-75 rotate-90 opacity-0'
                    : 'scale-100 rotate-0 opacity-100'
                }`}
                aria-hidden="true"
              />
              <X
                className={`absolute h-4 w-4 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  mobileMenuOpen
                    ? 'scale-100 rotate-0 opacity-100'
                    : 'scale-75 -rotate-90 opacity-0'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      <div
        aria-hidden={!mobileMenuOpen}
        className={`mx-auto max-w-5xl grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
          mobileMenuOpen
            ? 'mt-2 grid-rows-[1fr] opacity-100'
            : 'pointer-events-none mt-0 grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="mx-3 rounded-2xl border border-slate-900/10 bg-white/95 p-2 shadow-[var(--shadow-dock)] backdrop-blur-xl sm:mx-0 dark:border-violet-400/20 dark:bg-[#0B1020]/95"
          >
            <ul className="flex flex-col gap-1">
              {profileData.nav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-violet-600/10 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-slate-100'
                      }`}
                    >
                      <span>{item.label[locale]}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-violet-600 dark:bg-cyan-400"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
