import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Command,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'overview', label: 'Impact' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'recruiters', label: 'Hire Me' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenTerminal,
}) => {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = ['hero', ...NAV_ITEMS.map((i) => i.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4 no-print">
      <div
        className={`mx-auto max-w-6xl transition-all duration-300 rounded-2xl ${
          scrolled
            ? 'surface-card px-4 py-2.5 shadow-lg'
            : 'bg-transparent border border-transparent px-2 py-2'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-cyan-500 to-indigo-500 p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[var(--bg-surface)] font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
                {PROFILE.initials}
              </span>
            </span>
            <div className="hidden sm:flex flex-col text-left leading-none">
              <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {PROFILE.name}
              </span>
              <span className="mt-0.5 font-mono text-[10px] text-emerald-500 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Open to work
              </span>
            </div>
          </button>

          {/* Desktop nav pills */}
          <nav className="hidden lg:flex items-center gap-1 rounded-xl p-1 bg-[var(--bg-muted)]/60 border border-[var(--border-subtle)]">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Utility controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCommand}
              title="Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 text-[var(--text-secondary)] hover:border-emerald-500/40 hover:text-[var(--text-primary)] transition cursor-pointer"
            >
              <Command className="h-3.5 w-3.5 text-emerald-500" />
              <span className="font-mono text-[11px]">⌘K</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              title="Open Interactive Terminal"
              aria-label="Open Interactive Terminal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 text-[var(--text-secondary)] hover:border-cyan-500/40 hover:text-cyan-400 transition cursor-pointer"
            >
              <Terminal className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-label="Toggle color theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 text-[var(--text-secondary)] hover:border-emerald-500/40 hover:text-[var(--text-primary)] transition cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-3 grid grid-cols-2 gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                      active === item.id
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommand();
                  }}
                  className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-2 text-xs font-mono text-[var(--text-secondary)]"
                >
                  <Command className="h-3.5 w-3.5 text-emerald-500" />
                  Open Command Palette
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
