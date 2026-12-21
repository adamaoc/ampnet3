'use client';

import { SITE } from '@/data/site-copy';
import { iconButton, lockup, primaryButton } from '@/lib/studio';
import { Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const NAV = [
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/works/' },
  { name: 'Pricing', href: '/pricing/' },
  { name: 'About', href: '/about/' },
];

function isActive(pathname: string, href: string) {
  if (href.startsWith('/#')) return false;
  const path = href.replace(/\/$/, '') || '/';
  if (path === '/works') return pathname.startsWith('/works');
  if (path === '/about') return pathname.startsWith('/about');
  if (path === '/contact') return pathname.startsWith('/contact');
  return pathname === path || pathname === `${path}/`;
}

export default function Navigation() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    const currentTheme = document.documentElement.getAttribute('data-theme');
    setDarkMode(currentTheme === 'dark');
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
      html.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode, mounted]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/90">
      <nav
        className="mx-auto flex max-w-[calc(64rem+3rem)] items-center gap-2 px-4 py-3 min-[390px]:gap-3 min-[390px]:px-6"
        aria-label="Primary"
      >
        <Link href="/" className={`${lockup} mr-auto text-lg`}>
          {SITE.name}
        </Link>

        <div className="hidden items-center gap-6 md:mr-3 md:flex">
          {NAV.map(item => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`inline-flex min-h-6 items-center text-sm font-medium transition-colors ${
                  active
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <Link
          href={SITE.primaryHref}
          className={`${primaryButton} min-h-11 whitespace-nowrap px-4 max-[359px]:hidden md:min-h-0`}
        >
          {SITE.primaryCta}
        </Link>

        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className={iconButton}
          aria-label={
            mounted && darkMode ? 'Switch to light mode' : 'Switch to dark mode'
          }
        >
          {mounted ? (
            darkMode ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )
          ) : (
            <span className="h-4 w-4" />
          )}
        </button>

        <button
          ref={menuButtonRef}
          type="button"
          className={`${iconButton} md:hidden`}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <div
        id="primary-menu"
        hidden={!menuOpen}
        className={`${menuOpen ? 'block' : 'hidden'} border-t border-slate-200 bg-slate-50 px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-1">
          {NAV.map(item => (
            <Link
              key={item.name}
              href={item.href}
              className="rounded-lg px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 dark:text-slate-100 dark:hover:bg-slate-900"
            >
              {item.name}
            </Link>
          ))}
          {/* The header has no room for this button on the smallest phones. */}
          <Link
            href={SITE.primaryHref}
            className={`${primaryButton} mt-2 min-h-11 min-[360px]:hidden`}
          >
            {SITE.primaryCta}
          </Link>
        </div>
      </div>
    </header>
  );
}
