import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Copy } from 'lucide-react';
import { CUSTOM_HOOKS_SNIPPETS, SKILLS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const SKILL_TABS = [
  'All',
  'Frontend',
  'Backend & DB',
  'AI & MCP',
  'Cloud & Testing',
  'Languages',
] as const;

interface SkillsProps {
  onCopy: (text: string, message: string) => void;
}

export const Skills: React.FC<SkillsProps> = ({ onCopy }) => {
  const [tab, setTab] = useState<(typeof SKILL_TABS)[number]>('All');
  const [hookIdx, setHookIdx] = useState(0);

  const visible =
    tab === 'All' ? SKILLS : SKILLS.filter((s) => s.category === tab);

  const activeHook = CUSTOM_HOOKS_SNIPPETS[hookIdx];

  return (
    <section id="skills" className="py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-10" />
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fuchsia-400 mb-2">
              04 / Technical Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Skills &amp; Engineering Craft
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Full-stack fluency anchored in React 19, Next.js 16, TypeScript,
              Node.js, Azure CI/CD, and AI-assisted development workflows.
            </p>
          </motion.div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-1">
            {SKILL_TABS.map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]"
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Skills Grid */}
          <motion.div
            layout
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((skill) => (
                <motion.div
                  layout
                  key={`${skill.category}-${skill.name}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-3.5 hover:border-emerald-500/35 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[10px] text-emerald-500 tabular-nums">
                      {skill.level}%
                    </span>
                  </div>
                  <p className="text-[10px] text-[var(--text-muted)] mb-2 truncate">
                    {skill.note}
                  </p>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-500/15">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          'linear-gradient(90deg, var(--c-1), var(--c-2), var(--c-3), var(--c-4))',
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Interactive Reusable Hooks Code Preview */}
          <SpotlightCard className="lg:col-span-5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
                  <Code2 className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    Reusable Custom Hooks
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Patterns from 15+ production UI modules
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onCopy(activeHook.code, `Copied ${activeHook.name}`)
                }
                title="Copy snippet"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-emerald-500 hover:border-emerald-500/40 transition cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* File tabs */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {CUSTOM_HOOKS_SNIPPETS.map((snippet, idx) => (
                <button
                  key={snippet.name}
                  type="button"
                  onClick={() => setHookIdx(idx)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition cursor-pointer border ${
                    hookIdx === idx
                      ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/35'
                      : 'bg-[var(--bg-muted)]/60 text-[var(--text-muted)] border-transparent hover:text-[var(--text-primary)]'
                  }`}
                >
                  {snippet.name}
                </button>
              ))}
            </div>

            <p className="text-xs text-[var(--text-secondary)] mb-3">
              {activeHook.desc}
            </p>

            {/* Code window */}
            <div className="rounded-xl bg-zinc-950 border border-white/10 overflow-hidden">
              <div className="flex items-center gap-1.5 px-3.5 py-2 border-b border-white/10 bg-white/[0.03]">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-[10px] text-zinc-400">
                  src/hooks/{activeHook.name}
                </span>
              </div>
              <pre className="p-4 overflow-x-auto font-mono text-[11.5px] leading-relaxed text-emerald-200/90">
                <code>{activeHook.code}</code>
              </pre>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
