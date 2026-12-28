'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { profileData } from '@/data/profile';

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMobileMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    const updateEdgeActive = () => {
      const scrollTop = window.scrollY;
      if (scrollTop < 80) {
        setActiveId((prev) => (prev === 'about' ? prev : 'about'));
      } else if (
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId((prev) => (prev === 'contact' ? prev : 'contact'));
      }
    };

    updateEdgeActive();
    window.addEventListener('scroll', updateEdgeActive, { passive: true });
    return () => window.removeEventListener('scroll', updateEdgeActive);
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
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(
          drawer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    first?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== 'Tab' || focusables.length === 0) return;

      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeMenu, mobileMenuOpen]);

  const ui = profileData.ui;
  const switchLangLabel = ui.switchLang[locale];
  const themeActionLabel =
    theme === 'dark' ? ui.lightMode[locale] : ui.darkMode[locale];
  const menuText = mobileMenuOpen ? ui.closeLabel[locale] : ui.menuLabel[locale];
  const menuAriaLabel = mobileMenuOpen
    ? ui.closeMenu[locale]
    : ui.openMenu[locale];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <a href="#main-content" className="skip-link">
        {ui.skipToContent[locale]}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#about"
          onClick={() => {
            setActiveId('about');
            setMobileMenuOpen(false);
          }}
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2.5 rounded-sm transition-colors hover:text-[var(--accent)] sm:justify-start sm:pr-2"
        >
          <span
            aria-hidden="true"
            className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-sm bg-[var(--ink-primary)] font-mono text-[11px] font-bold tracking-tight text-[var(--bg-canvas)]"
          >
            <span className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]" />
            <span className="pt-[1px]">{profileData.monogram}</span>
          </span>
          <span className="sr-only whitespace-nowrap text-sm font-bold tracking-[-0.015em] text-[var(--ink-primary)] sm:not-sr-only sm:inline">
            {profileData.name}
          </span>
        </a>

        <nav
          aria-label={locale === 'vi' ? 'Điều hướng chính' : 'Primary'}
          className="hidden items-center gap-1 lg:flex"
        >
          {profileData.nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => setActiveId(item.id)}
                className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap px-2.5 text-[13px] transition-colors ${
                  isActive
                    ? 'font-semibold text-[var(--ink-primary)]'
                    : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span>{item.label[locale]}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-1.5 h-[2px] bg-[var(--accent)]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={switchLangLabel}
            className="inline-flex items-center overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLocale('vi')}
              aria-pressed={locale === 'vi'}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 transition-colors ${
                locale === 'vi'
                  ? 'bg-[var(--ink-primary)] font-bold text-[var(--bg-canvas)]'
                  : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-l border-[var(--border-strong)] px-2 transition-colors ${
                locale === 'en'
                  ? 'bg-[var(--ink-primary)] font-bold text-[var(--bg-canvas)]'
                  : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeActionLabel}
            title={themeActionLabel}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--accent)] active:translate-y-px"
          >
            <SunIcon className="hidden h-4 w-4 dark:block" />
            <MoonIcon className="block h-4 w-4 dark:hidden" />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={menuAriaLabel}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-surface-muted)] active:translate-y-px lg:hidden"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
            <span>{menuText}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          ref={drawerRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'vi' ? 'Menu điều hướng' : 'Navigation menu'}
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:hidden"
        >
          <nav
            aria-label={locale === 'vi' ? 'Điều hướng di động' : 'Mobile'}
            className="mx-auto max-w-6xl px-4 py-3 sm:px-6"
          >
            <ul className="divide-y divide-[var(--border-hairline)]">
              {profileData.nav.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => {
                        setActiveId(item.id);
                        closeMenu(false);
                      }}
                      className={`flex min-h-[44px] items-center justify-between gap-3 py-2.5 text-sm transition-colors ${
                        isActive
                          ? 'border-l-2 border-[var(--accent)] pl-3 font-semibold text-[var(--ink-primary)]'
                          : 'pl-3 font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span>{item.label[locale]}</span>
                      <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                        {String(idx).padStart(2, '0')}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 border-t border-[var(--border-hairline)] pt-3">
              <button
                type="button"
                onClick={() => closeMenu(true)}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]"
              >
                {ui.closeLabel[locale]}
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
