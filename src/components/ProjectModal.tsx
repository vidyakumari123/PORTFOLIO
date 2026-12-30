import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/70 backdrop-blur-sm"
          />

          {/* Modal container */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl surface-solid border-[var(--border-strong)] shadow-2xl"
          >
            {/* Header gradient banner */}
            <div
              className={`sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-gradient-to-r ${project.accent} px-6 py-5 backdrop-blur-xl bg-[var(--bg-surface)]/90`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500 border border-emerald-500/30">
                    <Layers className="h-3 w-3" />
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {project.role} · {project.period}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                  {project.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="shrink-0 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              {/* Summary + Action buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                  {project.summary}
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-md hover:-translate-y-0.5 transition"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-muted)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-emerald-500/40 transition"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                  )}
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-4 text-center"
                  >
                    <p className="font-display text-xl font-bold text-gradient">
                      {m.value}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/40 p-5">
                  <div className="flex items-center gap-2 mb-2 text-xs font-mono font-semibold text-amber-500">
                    <Target className="h-4 w-4" />
                    THE PROBLEM
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                  <div className="flex items-center gap-2 mb-2 text-xs font-mono font-semibold text-emerald-500">
                    <Wrench className="h-4 w-4" />
                    THE SOLUTION
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Visual System Architecture Flow */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3">
                  System Architecture Flow
                </h3>
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
                  {project.architecture.map((node, i) => (
                    <React.Fragment key={node.step}>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 shadow-sm"
                      >
                        <span className="font-mono text-[10px] text-emerald-500 font-semibold">
                          {node.step}
                        </span>
                        <p className="font-display text-sm font-semibold text-[var(--text-primary)] mt-0.5">
                          {node.label}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          {node.detail}
                        </p>
                      </motion.div>
                      {i < project.architecture.length - 1 && (
                        <ArrowRight className="hidden md:block h-4 w-4 shrink-0 text-emerald-500/70" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Key engineering highlights */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3">
                  Key Engineering Highlights
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div className="pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
