'use client';

import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { profileData } from '@/data/profile';

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const { toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profileData.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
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
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled
          ? 'border-slate-200/90 bg-[#F8FAFC]/90 shadow-[0_1px_12px_-6px_rgba(15,23,42,0.12)] dark:border-teal-500/20 dark:bg-[#070B0E]/90 dark:shadow-[0_1px_16px_-8px_rgba(20,184,166,0.2)]'
          : 'border-slate-200/70 bg-[#F8FAFC]/75 dark:border-white/10 dark:bg-[#070B0E]/75'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#about"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F6A62] font-mono text-xs font-bold tracking-wider text-white ring-1 ring-teal-400/30 transition-transform duration-200 group-hover:scale-[1.03] dark:bg-gradient-to-br dark:from-[#14B8A6] dark:to-[#0F6A62] dark:text-[#041214]">
            {profileData.monogram}
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#0F6A62] dark:text-slate-100 dark:group-hover:text-teal-300 whitespace-nowrap">
            {profileData.name}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/70 p-1 dark:border-white/10 dark:bg-[#0D1418]/70"
        >
          {profileData.nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  isActive
                    ? 'bg-[#0F6A62] text-white dark:bg-teal-500/15 dark:text-teal-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100'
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
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white/80 p-0.5 font-mono text-[11px] font-semibold dark:border-white/10 dark:bg-[#0D1418]/80"
          >
            <button
              type="button"
              onClick={() => setLocale('vi')}
              aria-pressed={locale === 'vi'}
              className={`rounded-md px-2 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                locale === 'vi'
                  ? 'bg-[#0F6A62] text-white dark:bg-teal-500/20 dark:text-teal-300'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-md px-2 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                locale === 'en'
                  ? 'bg-[#0F6A62] text-white dark:bg-teal-500/20 dark:text-teal-300'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:border-teal-600/40 hover:text-[#0F6A62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-white/10 dark:bg-[#0D1418]/80 dark:text-slate-300 dark:hover:border-teal-400/40 dark:hover:text-teal-300"
          >
            <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
            <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? closeMenuLabel : openMenuLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:border-teal-600/40 hover:text-[#0F6A62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 lg:hidden dark:border-white/10 dark:bg-[#0D1418]/80 dark:text-slate-300 dark:hover:border-teal-400/40 dark:hover:text-teal-300"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-slate-200/80 bg-[#F8FAFC]/95 px-4 pb-4 pt-2 backdrop-blur-md lg:hidden dark:border-teal-500/15 dark:bg-[#070B0E]/95"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1">
            {profileData.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-teal-600/10 text-[#0F6A62] dark:bg-teal-500/15 dark:text-teal-300'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-slate-100'
                    }`}
                  >
                    <span>{item.label[locale]}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#0F6A62] dark:bg-teal-400"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
