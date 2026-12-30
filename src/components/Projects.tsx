import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Database,
  ExternalLink,
  FileCheck2,
  Github,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES = [
  'All',
  'AI & Next.js',
  'Enterprise & SAP',
  'Cloud & Backend',
] as const;

const ProjectMockup: React.FC<{ type: ProjectItem['mockupType'] }> = ({
  type,
}) => {
  if (type === 'prept') {
    return (
      <div className="relative h-full w-full p-4 flex flex-col justify-between bg-zinc-950/90 text-zinc-100 rounded-xl border border-white/10 overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            LIVE · Stream SDK
          </span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-300">
            Arcjet Protected
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2 my-3">
          <div className="col-span-3 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 border border-emerald-500/25 p-2.5 flex flex-col justify-between">
            <Bot className="h-4 w-4 text-emerald-400" />
            <div className="mt-3 space-y-1">
              <div className="h-1.5 w-4/5 rounded bg-white/30" />
              <div className="h-1.5 w-3/5 rounded bg-white/15" />
            </div>
          </div>
          <div className="col-span-2 rounded-lg bg-white/5 border border-white/10 p-2.5 flex flex-col justify-between">
            <span className="text-[9px] font-mono text-cyan-300">SCORE</span>
            <p className="font-display text-lg font-bold text-white leading-none">
              9.2<span className="text-[10px] text-zinc-400">/10</span>
            </p>
            <span className="text-[9px] text-emerald-400">AI Rubric</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-1.5 flex-1 rounded-full bg-emerald-500/70" />
          <span className="h-1.5 flex-1 rounded-full bg-cyan-400/70" />
          <span className="h-1.5 flex-1 rounded-full bg-indigo-400/70" />
          <span className="h-1.5 w-8 rounded-full bg-white/15" />
        </div>
      </div>
    );
  }

  if (type === 'vendor') {
    return (
      <div className="relative h-full w-full p-4 flex flex-col justify-between bg-zinc-950/90 text-zinc-100 rounded-xl border border-white/10 overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-cyan-400">
            <Database className="h-3.5 w-3.5" />
            SAP ERP SYNC
          </span>
          <span className="text-emerald-400">99.9% UP</span>
        </div>

        <div className="space-y-1.5 my-2.5">
          {[
            { id: 'PO-8492', label: 'Verified', pct: '100%', c: 'bg-emerald-500' },
            { id: 'PO-8493', label: 'Synced', pct: '84%', c: 'bg-cyan-400' },
            { id: 'PO-8494', label: 'Review', pct: '56%', c: 'bg-indigo-400' },
          ].map((row) => (
            <div
              key={row.id}
              className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 border border-white/5"
            >
              <span className="font-mono text-[10px] text-zinc-300 w-14">
                {row.id}
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full ${row.c}`}
                  style={{ width: row.pct }}
                />
              </div>
              <span className="text-[9px] text-zinc-400 w-12 text-right">
                {row.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
          <span>5,000+ suppliers</span>
          <span className="text-cyan-400">-60% recon time</span>
        </div>
      </div>
    );
  }

  if (type === 'invoice') {
    return (
      <div className="relative h-full w-full p-4 flex flex-col justify-between bg-zinc-950/90 text-zinc-100 rounded-xl border border-white/10 overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-indigo-300">
            <FileCheck2 className="h-3.5 w-3.5" />
            Azure AI Doc Intel
          </span>
          <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-indigo-200">
            Batch #42
          </span>
        </div>

        <div className="flex items-center gap-2 my-3">
          {['PDF', 'OCR', 'Validate', 'Approved'].map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex-1 rounded-lg bg-white/5 border border-white/10 py-2 text-center">
                <p className="font-mono text-[9px] text-zinc-300">{step}</p>
              </div>
              {i < 3 && (
                <span className="text-[10px] text-emerald-400 font-bold">›</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-zinc-400 flex items-center gap-1">
            <ShieldCheck className="h-3 w-3 text-emerald-400" />
            MongoDB Indexed
          </span>
          <span className="text-emerald-400">Multi-Step OK</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full p-4 flex flex-col justify-between bg-zinc-950/90 text-zinc-100 rounded-xl border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-amber-300">
          <BarChart3 className="h-3.5 w-3.5" />
          NIC SOCIAL AUDIT
        </span>
        <span className="text-emerald-400">50+ Auditors</span>
      </div>

      <div className="flex items-end gap-2 h-16 px-2 my-2">
        {[48, 72, 60, 86, 94, 78, 90].map((h, i) => (
          <div key={i} className="flex-1 flex flex-col justify-end h-full">
            <div
              className="w-full rounded-t bg-gradient-to-t from-amber-500/80 via-emerald-400/80 to-cyan-400/80"
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>3 Rural Schemes</span>
        <span className="text-amber-300">-35% audit time</span>
      </div>
    </div>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const visible =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-10" />
        {/* Header + Filters */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400 mb-2">
              02 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Featured Case Studies
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Click any project to explore the architecture diagram, engineering
              challenges, and quantified production impact.
            </p>
          </motion.div>

          {/* Animated filter tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-1">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <SpotlightCard
                  onClick={() => onSelectProject(project)}
                  className="h-full p-5 sm:p-6 flex flex-col"
                >
                  {/* Visual mockup banner */}
                  <div
                    className={`relative mb-5 h-44 rounded-2xl bg-gradient-to-br ${project.accent} p-3 border border-[var(--border-subtle)] transition-transform duration-500 group-hover:scale-[1.01]`}
                  >
                    <ProjectMockup type={project.mockupType} />
                    {project.featured && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-zinc-950/80 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                        <Sparkles className="h-3 w-3" />
                        Featured
                      </span>
                    )}
                    <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950/80 text-white border border-white/15 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-500">
                      <Layers className="h-3 w-3" />
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-emerald-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted)] mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-5 flex-1">
                    {project.summary}
                  </p>

                  {/* Key metrics mini row */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/55 px-3 py-2"
                      >
                        <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {m.value}
                        </p>
                        <p className="text-[10px] text-[var(--text-muted)]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="rounded-md px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                        +{project.tech.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Footer action bar */}
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>

                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-emerald-500/40 transition"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/25 transition"
                        >
                          Live Demo
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
