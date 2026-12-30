import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { COVER_LETTER, PROFILE, RECRUITER_PITCH } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface RecruiterCornerProps {
  onCopy: (text: string, message: string) => void;
  onOpenResume: () => void;
}

export const RecruiterCorner: React.FC<RecruiterCornerProps> = ({
  onCopy,
  onOpenResume,
}) => {
  const [showCover, setShowCover] = useState(false);

  return (
    <section id="recruiters" className="py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-10" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400 mb-2">
            06 / For Hiring Teams
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Recruiter Quick-Brief
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            Everything a hiring manager needs in 30 seconds — availability,
            one-click outreach summary, cover letter, and verified resume.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Quick Pitch Card */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    30-Second Candidate Summary
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Ready to forward to your engineering panel
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onCopy(RECRUITER_PITCH, 'Copied recruiter summary')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/25 transition cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Pitch
              </button>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/55 p-4 sm:p-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <p className="font-medium text-[var(--text-primary)]">
                Vidya Kumari — Frontend / Full-Stack SDE (2.6+ Yrs @ Grithika
                Labs)
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {[
                  'Core Web Vitals (LCP, CLS, INP) optimization → +35% organic monthly traffic',
                  'Playwright E2E automation → +40% test coverage & fewer regressions',
                  'Azure DevOps CI/CD with GitHub Actions & Docker deployments',
                  'AI-assisted engineering workflows (Claude, Cursor, MCP)',
                  'Creator of Prept — live AI Mock Interview Platform (Next.js 16 + React 19)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expandable Cover Letter */}
            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowCover((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-emerald-500 transition cursor-pointer"
                >
                  {showCover ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                  {showCover ? 'Hide Cover Letter' : 'Read Full Cover Letter'}
                </button>
                <button
                  type="button"
                  onClick={() => onCopy(COVER_LETTER, 'Copied full cover letter')}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)] hover:text-emerald-500 transition cursor-pointer"
                >
                  <Copy className="h-3 w-3" />
                  Copy letter
                </button>
              </div>

              <AnimatePresence>
                {showCover && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
                      {COVER_LETTER}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SpotlightCard>

          {/* Availability & Resume Actions */}
          <SpotlightCard delay={0.08} className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 border border-emerald-500/25 px-3 py-1 text-xs font-semibold text-emerald-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Actively Interviewing
              </div>

              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] leading-tight">
                Ready to join your team within 15 days.
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3">
                  <p className="text-[var(--text-muted)] mb-0.5">Target Roles</p>
                  <p className="font-semibold text-[var(--text-primary)]">
                    SDE / Frontend / Full-Stack
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3">
                  <p className="text-[var(--text-muted)] mb-0.5">Location</p>
                  <p className="font-semibold text-[var(--text-primary)]">
                    Bengaluru · Relocatable
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3">
                  <p className="text-[var(--text-muted)] mb-0.5">Notice</p>
                  <p className="font-semibold text-emerald-500">
                    Immediate / 15 Days
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-3">
                  <p className="text-[var(--text-muted)] mb-0.5">Degree</p>
                  <p className="font-semibold text-[var(--text-primary)]">
                    MCA · NIT Raipur (8.19)
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onOpenResume}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-4 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 transition cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Preview Formatted Resume
              </button>

              <a
                href={PROFILE.resumeDrive}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-emerald-500/40 transition"
              >
                Open Google Drive PDF
                <ExternalLink className="h-4 w-4 text-emerald-500" />
              </a>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  <Phone className="h-3.5 w-3.5 text-cyan-500" />
                  Call
                </a>
                <a
                  href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Vidya%20Kumari`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                >
                  <Mail className="h-3.5 w-3.5 text-emerald-500" />
                  Email
                </a>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
