import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Printer, X } from 'lucide-react';
import {
  CERTIFICATES,
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const skillGroups = [
    'Languages',
    'Frontend',
    'Backend & DB',
    'AI & MCP',
    'Cloud & Testing',
  ] as const;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/75 backdrop-blur-sm no-print"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl surface-solid border-[var(--border-strong)] shadow-2xl"
          >
            {/* Sticky bar */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-xl no-print">
              <div>
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Resume Preview
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Print directly or download the original Google Drive PDF
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-muted)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-emerald-500/40 transition cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
                <a
                  href={PROFILE.resumeDrive}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-zinc-950"
                >
                  Drive PDF
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Paper-like Resume Sheet */}
            <div className="p-6 sm:p-10 bg-white text-zinc-900 space-y-6">
              <header className="text-center border-b border-zinc-200 pb-4">
                <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950">
                  {PROFILE.name}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-zinc-600">
                  Bengaluru, India · {PROFILE.phone} · {PROFILE.email}
                </p>
                <div className="mt-1.5 flex items-center justify-center gap-3 text-xs font-medium text-emerald-700">
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <span>·</span>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <span>·</span>
                  <a
                    href={PROJECTS[0].liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Prept Live
                  </a>
                </div>
              </header>

              {/* Technical Skills */}
              <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-700 border-b border-zinc-200 pb-1 mb-2.5">
                  Technical Skills
                </h2>
                <div className="space-y-1 text-xs text-zinc-800">
                  {skillGroups.map((group) => (
                    <p key={group}>
                      <span className="font-semibold text-zinc-950">
                        {group}:{' '}
                      </span>
                      {SKILLS.filter((s) => s.category === group)
                        .map((s) => s.name)
                        .join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-700 border-b border-zinc-200 pb-1 mb-2.5">
                  Experience
                </h2>
                <div className="space-y-4">
                  {EXPERIENCE_TIMELINE.filter((i) => i.type === 'work').map(
                    (exp) => (
                      <div key={exp.id}>
                        <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-zinc-950">
                          <span>
                            {exp.organization} — {exp.role}
                          </span>
                          <span className="text-zinc-600">{exp.period}</span>
                        </div>
                        <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs text-zinc-700 leading-relaxed">
                          {exp.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* Projects */}
              <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-700 border-b border-zinc-200 pb-1 mb-2.5">
                  Key Projects
                </h2>
                <div className="space-y-3">
                  {PROJECTS.slice(0, 3).map((proj) => (
                    <div key={proj.id}>
                      <p className="text-xs font-semibold text-zinc-950">
                        {proj.title} — {proj.subtitle}{' '}
                        <span className="font-normal text-zinc-600">
                          ({proj.tech.slice(0, 6).join(', ')})
                        </span>
                      </p>
                      <ul className="mt-1 list-disc pl-4 space-y-0.5 text-xs text-zinc-700">
                        {proj.highlights.slice(0, 3).map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-700 border-b border-zinc-200 pb-1 mb-2.5">
                  Education
                </h2>
                <div className="space-y-2 text-xs text-zinc-800">
                  {EXPERIENCE_TIMELINE.filter(
                    (i) => i.type === 'education'
                  ).map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-wrap justify-between gap-2"
                    >
                      <span>
                        <span className="font-semibold text-zinc-950">
                          {edu.organization}
                        </span>{' '}
                        — {edu.role} ({edu.badge})
                      </span>
                      <span className="text-zinc-600">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certificates */}
              <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-700 border-b border-zinc-200 pb-1 mb-2.5">
                  Certificates &amp; Training
                </h2>
                <div className="space-y-1.5 text-xs text-zinc-800">
                  {CERTIFICATES.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex flex-wrap justify-between gap-2"
                    >
                      <span>
                        <span className="font-semibold text-zinc-950">
                          {cert.title}
                        </span>{' '}
                        — {cert.issuer} (ID: {cert.credentialId})
                      </span>
                      <span className="text-zinc-600">{cert.date}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
