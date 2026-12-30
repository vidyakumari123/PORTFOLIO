import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { MARQUEE_TECH, PROFILE } from '../data/portfolio';

const WITTY_QUOTES = [
  'Yes, I can center a div. 😄',
  'Works on my machine… and on Azure!',
  'Powered by masala chai & TypeScript ☕',
  'Playwright caught that bug first! 🪲',
  'I ship clean PRs, not Friday chaos 🚀',
  'Click me again — I have more puns.',
];

interface HeroProps {
  onCopyEmail: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onCopyEmail,
  onOpenResume,
  onOpenTerminal,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  // Subtle 3D tilt for portrait frame
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 18 });
  const sy = useSpring(my, { stiffness: 150, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    const current = PROFILE.roles[roleIndex];
    const speed = deleting ? 32 : 58;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (typed.length < current.length) {
          setTyped(current.slice(0, typed.length + 1));
        } else {
          window.setTimeout(() => setDeleting(true), 1700);
        }
      } else {
        if (typed.length > 0) {
          setTyped(current.slice(0, typed.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % PROFILE.roles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typed, deleting, roleIndex]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="hero"
      className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            {/* Live status pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available: {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 px-3 py-1.5 text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                Bengaluru · Open to Relocate
              </span>
            </motion.div>

            {/* Name & typing role */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-4"
            >
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.04] text-[var(--text-primary)]">
                Hi, I&apos;m{' '}
                <span className="text-gradient-animated">{PROFILE.name}</span>
              </h1>
              <div className="flex items-center gap-2 font-mono text-base sm:text-lg md:text-xl text-[var(--text-secondary)] min-h-[32px]">
                <span className="text-emerald-500 font-semibold">&gt;</span>
                <span>{typed}</span>
                <span className="animate-caret inline-block h-5 w-[2px] bg-emerald-500" />
              </div>
            </motion.div>

            {/* Bio summary */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-2xl space-y-2.5"
            >
              <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.tagline}
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
                {PROFILE.subTagline}
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-2.5 py-1">
                  🎓 NIT Raipur · MCA (8.19 GPA)
                </span>
                <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-2.5 py-1">
                  🏅 2 Verified Certificates
                </span>
                <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-2.5 py-1">
                  ⚡ Core Web Vitals &amp; AI/MCP
                </span>
              </div>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="group btn-aurora sheen-sweep inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-lg shadow-indigo-500/25 hover:shadow-pink-500/30 hover:-translate-y-0.5 transition-all"
              >
                Explore Case Studies
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-emerald-500/50 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <FileText className="h-4 w-4 text-emerald-500" />
                View Resume
              </button>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-cyan-500/40 transition-all cursor-pointer"
              >
                <Copy className="h-4 w-4 text-cyan-500" />
                Copy Email
              </button>
            </motion.div>

            {/* Quick links row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3 pt-2 text-sm text-[var(--text-muted)]"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] transition"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <span className="text-[var(--border-strong)]">/</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] transition"
              >
                <Linkedin className="h-4 w-4 text-cyan-500" />
                LinkedIn
              </a>
              <span className="text-[var(--border-strong)]">/</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] transition"
              >
                <Mail className="h-4 w-4 text-emerald-500" />
                {PROFILE.email}
              </a>
              <span className="text-[var(--border-strong)] hidden sm:inline">/</span>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs text-emerald-500 hover:bg-emerald-500/10 transition cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Run terminal()
              </button>
            </motion.div>
          </div>

          {/* Right column: Editorial portrait card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              className="relative w-full max-w-[380px] [perspective:1100px]"
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
            >
              {/* Orbiting animated constellation ring */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 420 420"
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none hidden sm:block absolute -inset-12 h-[calc(100%+96px)] w-[calc(100%+96px)] opacity-45"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="196"
                  fill="none"
                  stroke="url(#orbitGrad)"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle cx="210" cy="14" r="4.5" fill="#10B981" />
                <circle cx="406" cy="210" r="3.5" fill="#22D3EE" />
                <circle cx="210" cy="406" r="4" fill="#818CF8" />
                <defs>
                  <linearGradient id="orbitGrad" x1="0" y1="0" x2="420" y2="420">
                    <stop stopColor="#10B981" />
                    <stop offset="0.5" stopColor="#22D3EE" />
                    <stop offset="1" stopColor="#818CF8" />
                  </linearGradient>
                </defs>
              </motion.svg>

              {/* Soft multi-hue glow backdrop */}
              <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-tr from-emerald-500/30 via-fuchsia-500/25 to-amber-400/25 blur-2xl opacity-85" />

              {/* Clickable witty speech bubble */}
              <motion.button
                type="button"
                onClick={() => setQuoteIdx((i) => (i + 1) % WITTY_QUOTES.length)}
                whileHover={{ scale: 1.04, rotate: -1 }}
                whileTap={{ scale: 0.96 }}
                title="Click for another dev quote"
                className="hidden sm:flex absolute -top-9 right-2 z-20 items-center gap-1.5 rounded-2xl rounded-br-sm surface-solid border-emerald-500/35 px-3.5 py-2 text-[11px] font-medium text-[var(--text-primary)] shadow-lg cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={quoteIdx}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    {WITTY_QUOTES[quoteIdx]}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              <motion.div
                onClick={() => setQuoteIdx((i) => (i + 1) % WITTY_QUOTES.length)}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative rounded-[28px] p-2.5 surface-card border-[var(--border-strong)] shadow-2xl cursor-pointer"
              >
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[20px] bg-zinc-900">
                  <img
                    src={PROFILE.portrait}
                    alt="Vidya Kumari — Software Development Engineer"
                    className="h-full w-full object-cover object-top scale-[1.01] transition-transform duration-700 hover:scale-105"
                  />
                  {/* Bottom subtle readability scrim */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
                    <div>
                      <p className="font-display text-base font-semibold leading-tight">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs text-zinc-300">
                        SDE @ Grithika Labs
                      </p>
                    </div>
                    <span className="rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[10px] backdrop-blur-md border border-white/15">
                      NIT Raipur · MCA
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge: Experience */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -left-8 top-10 items-center gap-2.5 rounded-2xl surface-solid px-3.5 py-2.5 shadow-xl border-emerald-500/25"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 font-mono text-xs font-bold text-emerald-500">
                  2.6+
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Years Exp.
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Prod Full-Stack
                  </p>
                </div>
              </motion.div>

              {/* Floating badge: Traffic impact */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.4,
                }}
                className="hidden sm:flex absolute -right-6 bottom-20 items-center gap-2.5 rounded-2xl surface-solid px-3.5 py-2.5 shadow-xl border-cyan-500/25"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/15 font-mono text-xs font-bold text-cyan-500">
                  +35%
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    SEO Traffic
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Core Web Vitals
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Smooth infinite tech marquee */}
        <div className="mt-10 sm:mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-3">
            {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-4 py-1.5 font-mono text-xs text-[var(--text-secondary)] whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
