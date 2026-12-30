import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface CertificatesProps {
  onCopy: (text: string, message: string) => void;
}

export const Certificates: React.FC<CertificatesProps> = ({ onCopy }) => {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section id="certificates" className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-2">
              05 / Verified Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Certificates &amp; Training
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              Backed by real-world scenario assessments and official Government of
              India on-job training credentials. Click any certificate to inspect
              it in full resolution.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-500">
            <ShieldCheck className="h-3.5 w-3.5" />
            {CERTIFICATES.length} Verified Documents
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CERTIFICATES.map((cert, idx) => (
            <SpotlightCard
              key={cert.id}
              delay={idx * 0.08}
              onClick={() => setSelected(cert)}
              className="p-4 sm:p-5 flex flex-col h-full"
            >
              {/* Certificate Preview Thumbnail */}
              <div className="relative mb-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white aspect-[16/11]">
                <img
                  src={cert.image}
                  alt={`${cert.title} — ${cert.issuer}`}
                  className="h-full w-full object-contain bg-white transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/15 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-zinc-950/85 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/20 backdrop-blur-md">
                    <Maximize2 className="h-3.5 w-3.5 text-emerald-400" />
                    Inspect Full Certificate
                  </span>
                </div>
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-zinc-950/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                  <Award className="h-3 w-3" />
                  {cert.badge}
                </span>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] font-semibold text-emerald-500">
                  {cert.issuer}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <Calendar className="h-3 w-3" />
                  {cert.date}
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-emerald-500 transition-colors">
                {cert.title}
              </h3>
              <p className="text-xs font-medium text-[var(--text-muted)] mt-0.5 mb-2.5">
                {cert.subtitle}
              </p>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">
                {cert.summary}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {cert.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Footer ID & Download */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() =>
                    onCopy(cert.credentialId, `Copied ID: ${cert.credentialId}`)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-muted)]/80 px-2.5 py-1.5 font-mono text-[10.5px] text-[var(--text-secondary)] hover:text-emerald-500 border border-[var(--border-subtle)] transition cursor-pointer"
                  title="Copy credential ID"
                >
                  <Copy className="h-3 w-3" />
                  ID: {cert.credentialId}
                </button>

                <a
                  href={cert.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/12 px-3 py-1.5 text-[11px] font-semibold text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/20 transition"
                >
                  {cert.downloadUrl.endsWith('.pdf') ? (
                    <ExternalLink className="h-3.5 w-3.5" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  {cert.downloadLabel}
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[89] flex items-center justify-center p-4 sm:p-6 no-print"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl surface-solid border-[var(--border-strong)] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-xl">
                <div>
                  <p className="font-mono text-[11px] text-emerald-500 font-semibold">
                    {selected.issuer} · {selected.date}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {selected.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Signed by: {selected.signedBy}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-inner">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full h-auto max-h-[65vh] object-contain mx-auto"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onCopy(
                        selected.credentialId,
                        `Copied ID: ${selected.credentialId}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-emerald-500/40 transition cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5 text-emerald-500" />
                    Credential ID: {selected.credentialId}
                  </button>
                  <a
                    href={selected.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-zinc-950"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {selected.downloadLabel}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
