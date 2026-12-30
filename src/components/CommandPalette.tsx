import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bot,
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Gauge,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS, RECRUITER_PITCH, type ProjectItem } from '../data/portfolio';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.FC<{ className?: string }>;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  onOpenAI: () => void;
  onSelectProject: (p: ProjectItem) => void;
  onCopy: (text: string, msg: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  theme,
  onClose,
  onToggleTheme,
  onOpenTerminal,
  onOpenResume,
  onOpenAI,
  onSelectProject,
  onCopy,
}) => {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const jump = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'nav-impact',
        group: 'Navigate',
        label: 'Engineering Impact & Core Web Vitals',
        icon: Gauge,
        run: () => jump('overview'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Featured Case Studies',
        icon: FolderGit2,
        run: () => jump('projects'),
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Experience & Education Timeline',
        icon: Briefcase,
        run: () => jump('experience'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Skills & Custom Hooks',
        icon: Code2,
        run: () => jump('skills'),
      },
      {
        id: 'nav-certs',
        group: 'Navigate',
        label: 'Verified Certificates & Training',
        hint: 'LearnTube.ai · NIC Patna',
        icon: Award,
        run: () => jump('certificates'),
      },
      {
        id: 'nav-hire',
        group: 'Navigate',
        label: 'Recruiter Quick-Brief',
        icon: Sparkles,
        run: () => jump('recruiters'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact Form & Details',
        icon: Mail,
        run: () => jump('contact'),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Case Studies',
        label: `Open ${p.title}`,
        hint: p.subtitle,
        icon: FolderGit2,
        run: () => {
          onClose();
          onSelectProject(p);
        },
      })),
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Preview Formatted Resume',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-ai',
        group: 'Quick Actions',
        label: 'Ask Vidya AI Copilot (Funny Clone)',
        hint: 'Claude · MCP',
        icon: Bot,
        run: () => {
          onClose();
          onOpenAI();
        },
      },
      {
        id: 'act-terminal',
        group: 'Quick Actions',
        label: 'Launch Interactive Terminal',
        hint: 'vidya@portfolio:~$',
        icon: Terminal,
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        run: () => {
          onClose();
          onCopy(PROFILE.email, 'Email copied to clipboard');
        },
      },
      {
        id: 'act-copy-pitch',
        group: 'Quick Actions',
        label: 'Copy 30-Second Recruiter Pitch',
        icon: Copy,
        run: () => {
          onClose();
          onCopy(RECRUITER_PITCH, 'Copied recruiter summary');
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ],
    [theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setIndex((i) => (i + 1) % Math.max(1, filtered.length));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setIndex((i) =>
          (i - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
        );
      }
      if (e.key === 'Enter' && filtered[index]) {
        e.preventDefault();
        filtered[index].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, filtered, index, onClose]);

  const groups = Array.from(new Set(filtered.map((a) => a.group)));

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[88] flex items-start justify-center pt-[12vh] px-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl surface-solid border-[var(--border-strong)] shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 text-emerald-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((group) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {group}
                    </p>
                    {filtered
                      .filter((a) => a.group === group)
                      .map((action) => {
                        const globalIdx = filtered.indexOf(action);
                        const selected = globalIdx === index;
                        const Icon = action.icon;
                        return (
                          <button
                            key={action.id}
                            type="button"
                            onMouseEnter={() => setIndex(globalIdx)}
                            onClick={action.run}
                            className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition cursor-pointer ${
                              selected
                                ? 'bg-emerald-500/12 text-[var(--text-primary)]'
                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <Icon
                                className={`h-4 w-4 shrink-0 ${
                                  selected
                                    ? 'text-emerald-500'
                                    : 'text-[var(--text-muted)]'
                                }`}
                              />
                              <span className="truncate font-medium">
                                {action.label}
                              </span>
                              {action.hint && (
                                <span className="hidden sm:inline truncate text-[11px] font-mono text-[var(--text-muted)]">
                                  {action.hint}
                                </span>
                              )}
                            </span>
                            {selected && (
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            )}
                          </button>
                        );
                      })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
