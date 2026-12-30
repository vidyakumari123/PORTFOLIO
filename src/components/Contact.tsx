import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ContactProps {
  onCopy: (text: string, message: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onCopy }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name}${company ? ` (${company})` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Vidya,\n\n${message}\n\nBest regards,\n${name}\n${email}${
        company ? `\n${company}` : ''
      }`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-10 sm:py-14 px-4 sm:px-6 pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-10" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 mb-2">
            07 / Get In Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Let&apos;s build something sharp.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
            Open to Frontend, Full-Stack, and SDE roles in Bengaluru or
            relocation opportunities across India.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-3">
            {[
              {
                icon: Mail,
                label: 'Primary Email',
                value: PROFILE.email,
                copyValue: PROFILE.email,
                href: `mailto:${PROFILE.email}`,
              },
              {
                icon: Mail,
                label: 'Alternate Email',
                value: PROFILE.altEmail,
                copyValue: PROFILE.altEmail,
                href: `mailto:${PROFILE.altEmail}`,
              },
              {
                icon: Phone,
                label: 'Phone / WhatsApp',
                value: PROFILE.phone,
                copyValue: PROFILE.phone,
                href: `tel:${PROFILE.phoneRaw}`,
              },
              {
                icon: MapPin,
                label: 'Location',
                value: `${PROFILE.location} (Roots: ${PROFILE.hometown})`,
                copyValue: PROFILE.location,
              },
            ].map(({ icon: Icon, label, value, copyValue, href }) => (
              <SpotlightCard key={label} className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-500">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[var(--text-muted)]">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-medium text-[var(--text-primary)] hover:text-emerald-500 transition truncate block"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy(copyValue, `Copied ${label}`)}
                    aria-label={`Copy ${label}`}
                    className="shrink-0 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-emerald-500 hover:border-emerald-500/40 transition cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </SpotlightCard>
            ))}

            {/* Social Row */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-sm font-semibold text-[var(--text-primary)] hover:border-emerald-500/40 transition group"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-emerald-500 transition" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-sm font-semibold text-[var(--text-primary)] hover:border-cyan-500/40 transition group"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-cyan-500" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-cyan-500 transition" />
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Message Draft Ready!
                </h3>
                <p className="max-w-md text-sm text-[var(--text-secondary)]">
                  Your default email app has been opened with your message to{' '}
                  <span className="font-mono text-emerald-500">
                    {PROFILE.email}
                  </span>
                  . You can also copy the message directly below.
                </p>
                <div className="flex flex-wrap gap-2 justify-center pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onCopy(
                        `Hi Vidya,\n\n${message}\n\n— ${name} (${email}${
                          company ? `, ${company}` : ''
                        })`,
                        'Copied message text'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/25 transition cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Message
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-muted)] transition cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none transition"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-company"
                    className="text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Company / Role (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Senior Frontend Engineer · Bengaluru"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or project..."
                    className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Send Message via Email
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </SpotlightCard>
        </div>

        {/* Footer */}
        <footer className="mt-14 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name} · Crafted with React 19,
            Tailwind v4 &amp; Framer Motion
          </p>
          <p className="font-mono">
            Press{' '}
            <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-muted)] px-1.5 py-0.5 text-[10px] text-[var(--text-primary)]">
              Ctrl K
            </kbd>{' '}
            anytime to navigate fast
          </p>
        </footer>
      </div>
    </section>
  );
};
