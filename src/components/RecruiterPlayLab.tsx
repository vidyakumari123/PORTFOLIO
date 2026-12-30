import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bug,
  Coffee,
  Laugh,
  PartyPopper,
  RefreshCw,
  Rocket,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

const NO_BUTTON_LABELS = [
  'Maybe later',
  'Nice try 😅',
  'Error 404: No',
  'Ask Claude first!',
  'Vitals say YES',
  'Too slow! 🏃‍♀️',
  'CSS won’t let me',
];

const CHAI_STATUSES = [
  'Idle — waiting for chai ☕',
  '1 cup — reading the PR description carefully',
  '2 cups — centering divs on the first try',
  '3 cups — optimizing LCP down to 1.6s ⚡',
  '4 cups — writing Playwright E2E tests happily',
  '5+ cups — I AM the MCP server now 🤖',
];

const DEV_JOKES = [
  {
    q: 'Why do frontend developers prefer dark mode?',
    a: 'Because light attracts bugs. 🪲',
  },
  {
    q: 'What is a developer’s favorite tea?',
    a: 'Chai-peScript. (And obviously masala chai!) ☕',
  },
  {
    q: 'Why did the CSS developer break up with the table?',
    a: 'Because there was no flex in the relationship.',
  },
  {
    q: 'How do I know my E2E tests are working?',
    a: 'When they fail right before a Friday 5 PM deploy and save everyone’s weekend. 😅',
  },
  {
    q: 'A SQL query walks into a bar, sees two tables and asks...',
    a: '“May I JOIN you?”',
  },
  {
    q: 'Why did the React component go to therapy?',
    a: 'It had too many unresolved side effects in useEffect.',
  },
];

interface BugTarget {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

const spawnBug = (id: number): BugTarget => ({
  id,
  x: 12 + Math.random() * 74,
  y: 18 + Math.random() * 62,
  emoji: ['🐛', '🪲', '🦟'][Math.floor(Math.random() * 3)],
});

interface RecruiterPlayLabProps {
  onCelebrate: (message: string) => void;
  onMatrix: () => void;
}

export const RecruiterPlayLab: React.FC<RecruiterPlayLabProps> = ({
  onCelebrate,
  onMatrix,
}) => {
  // 1. Dodging "Maybe Later" button state
  const [noClicks, setNoClicks] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [hired, setHired] = useState(false);

  // 2. Chai / Coffee meter
  const [cups, setCups] = useState(1);
  const [cupPops, setCupPops] = useState<number[]>([]);

  // 3. Bug squisher mini-game
  const [bugs, setBugs] = useState<BugTarget[]>([
    spawnBug(1),
    spawnBug(2),
    spawnBug(3),
  ]);
  const [squished, setSquished] = useState(0);

  // 4. Dev jokes
  const [jokeIdx, setJokeIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(true);

  const dodgeNo = () => {
    const nextX = (Math.random() - 0.5) * 170;
    const nextY = (Math.random() - 0.5) * 70;
    setNoOffset({ x: nextX, y: nextY });
    setNoClicks((c) => c + 1);
  };

  const handleYes = () => {
    setHired(true);
    onCelebrate('Woohoo! 🎉 Let’s schedule that interview — scrolling to Contact!');
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 1100);
  };

  const addChai = () => {
    setCups((c) => Math.min(c + 1, 9));
    const id = Date.now() + Math.random();
    setCupPops((p) => [...p.slice(-5), id]);
    window.setTimeout(() => {
      setCupPops((p) => p.filter((item) => item !== id));
    }, 900);
    if (cups + 1 === 5) {
      onCelebrate('Overclocked on chai! ⚡ MCP superpowers unlocked!');
    }
  };

  const squishBug = (id: number) => {
    const nextCount = squished + 1;
    setSquished(nextCount);
    setBugs((prev) =>
      prev.map((b) => (b.id === id ? spawnBug(Date.now() + Math.random()) : b))
    );
    if (nextCount === 5) {
      onCelebrate('🏆 Playwright Badge Unlocked: 5 bugs squished before prod!');
    }
  };

  const nextJoke = () => {
    setShowAnswer(false);
    setJokeIdx((i) => (i + 1) % DEV_JOKES.length);
    window.setTimeout(() => setShowAnswer(true), 220);
  };

  const statusText = CHAI_STATUSES[Math.min(cups, CHAI_STATUSES.length - 1)];
  const joke = DEV_JOKES[jokeIdx];

  return (
    <section id="playground" className="py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-10" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-rose-400 mb-2">
              ✨ Bonus / Dev Playground
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Serious code. Light-hearted energy.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Because great engineers ship great products and still remember how
              to have fun. Try clicking around — there&apos;s even a Konami code!
            </p>
          </div>
          <button
            type="button"
            onClick={onMatrix}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-500 hover:bg-emerald-500/20 transition cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Trigger Matrix Mode
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Dodging "No" Interview Meme */}
          <SpotlightCard
            className="p-6 min-h-[250px] flex flex-col justify-between"
            spotlightColor="rgba(244, 63, 94, 0.12)"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-rose-400 mb-2">
                <PartyPopper className="h-4 w-4" />
                CRITICAL DECISION
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Should your team interview Vidya?
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Go ahead, try clicking &ldquo;Maybe later&rdquo; — I dare you.
              </p>
            </div>

            {hired ? (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="my-5 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 p-4 text-center"
              >
                <p className="font-display text-lg font-bold text-emerald-500">
                  Best decision of Q1! 🎉
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  I promise to write clean TypeScript &amp; pass all Playwright
                  checks.
                </p>
              </motion.div>
            ) : (
              <div className="relative flex flex-wrap items-center gap-3 pt-8 pb-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-500/25 cursor-pointer"
                >
                  <Rocket className="h-4 w-4" />
                  Yes, obviously!
                </motion.button>

                <motion.button
                  type="button"
                  animate={{ x: noOffset.x, y: noOffset.y }}
                  transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                  onMouseEnter={dodgeNo}
                  onClick={dodgeNo}
                  className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-muted)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer select-none"
                >
                  {NO_BUTTON_LABELS[noClicks % NO_BUTTON_LABELS.length]}
                </motion.button>
              </div>
            )}

            <p className="font-mono text-[10px] text-[var(--text-muted)]">
              Attempts to say no: <span className="text-rose-400">{noClicks}</span>{' '}
              (blocked by Arcjet 😄)
            </p>
          </SpotlightCard>

          {/* Card 2: Chai & Caffeine Engine */}
          <SpotlightCard
            className="p-6 min-h-[250px] flex flex-col justify-between"
            spotlightColor="rgba(245, 158, 11, 0.14)"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-amber-500 mb-2">
                  <Coffee className="h-4 w-4" />
                  PRODUCTIVITY ENGINE
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Fuel the Engineer
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  {statusText}
                </p>
              </div>
              <span className="font-display text-3xl font-bold text-amber-500 tabular-nums">
                {cups}
                <span className="text-sm font-mono text-[var(--text-muted)]">
                  /9
                </span>
              </span>
            </div>

            <div className="my-4 space-y-2">
              <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-500/20">
                <motion.div
                  animate={{ width: `${(cups / 9) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-emerald-400"
                />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span>Sleepy</span>
                <span>Flow State</span>
                <span>10x Mode</span>
              </div>
            </div>

            <div className="relative flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={addChai}
                className="relative inline-flex items-center gap-2 rounded-xl bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-500 border border-amber-500/35 hover:bg-amber-500/25 transition cursor-pointer"
              >
                <Coffee className="h-4 w-4" />
                Pour Another Cup ☕
                <AnimatePresence>
                  {cupPops.map((id) => (
                    <motion.span
                      key={id}
                      initial={{ opacity: 1, y: 0, x: 0 }}
                      animate={{
                        opacity: 0,
                        y: -46,
                        x: (Math.random() - 0.5) * 40,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.8 }}
                      className="pointer-events-none absolute -top-2 right-2 text-base"
                    >
                      ☕
                    </motion.span>
                  ))}
                </AnimatePresence>
              </motion.button>
              <button
                type="button"
                onClick={() => setCups(0)}
                className="rounded-xl border border-[var(--border-subtle)] px-3 py-2.5 text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition cursor-pointer"
              >
                Reset
              </button>
            </div>
          </SpotlightCard>

          {/* Card 3: Mini Bug Squisher */}
          <SpotlightCard
            className="p-6 min-h-[250px] flex flex-col justify-between"
            spotlightColor="rgba(16, 185, 129, 0.14)"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-500 mb-1">
                  <Bug className="h-4 w-4" />
                  MINI-GAME · PRODUCTION SAFE
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Squish Bugs Before Deploy
                </h3>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/12 border border-emerald-500/25 px-3 py-1 font-mono text-xs font-bold text-emerald-500">
                <Trophy className="h-3.5 w-3.5" />
                {squished}
              </div>
            </div>

            <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-zinc-950 border border-white/10">
              <div className="bg-dot-grid absolute inset-0 opacity-40" />
              <span className="absolute top-2 left-3 font-mono text-[10px] text-zinc-500">
                staging-env://tap-the-bugs
              </span>
              {bugs.map((bug) => (
                <motion.button
                  key={bug.id}
                  type="button"
                  onClick={() => squishBug(bug.id)}
                  initial={{ scale: 0, rotate: -25 }}
                  animate={{
                    scale: [1, 1.12, 1],
                    x: [0, 8, -8, 0],
                    y: [0, -6, 6, 0],
                    rotate: [0, 12, -12, 0],
                  }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileTap={{ scale: 0.4, rotate: 90 }}
                  style={{ left: `${bug.x}%`, top: `${bug.y}%` }}
                  aria-label="Squish bug"
                  className="absolute -translate-x-1/2 -translate-y-1/2 text-2xl cursor-crosshair select-none drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                >
                  {bug.emoji}
                </motion.button>
              ))}
            </div>

            <p className="mt-2 font-mono text-[10px] text-[var(--text-muted)]">
              {squished >= 5
                ? '🏆 Certified Bug Terminator! Playwright approves.'
                : `Squish ${5 - squished} more to unlock the Playwright badge!`}
            </p>
          </SpotlightCard>

          {/* Card 4: Dev Joke Dispenser */}
          <SpotlightCard
            className="p-6 min-h-[250px] flex flex-col justify-between"
            spotlightColor="rgba(99, 102, 241, 0.14)"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px] text-indigo-400">
                <Laugh className="h-4 w-4" />
                DEV HUMOR.TS
              </div>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                #{jokeIdx + 1} / {DEV_JOKES.length}
              </span>
            </div>

            <div className="my-4 min-h-[100px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={jokeIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <p className="font-display text-lg font-semibold text-[var(--text-primary)] leading-snug">
                    {joke.q}
                  </p>
                  <p
                    className={`text-sm font-medium text-emerald-500 transition-opacity duration-300 ${
                      showAnswer ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {joke.a}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={nextJoke}
              className="self-start inline-flex items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/12 px-4 py-2 text-xs font-semibold text-indigo-400 hover:bg-indigo-500/20 transition cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Next Joke
            </button>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
