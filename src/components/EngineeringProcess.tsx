import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import { ENGINEERING_STEPS, EXPLORING_NEXT } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const EngineeringProcess: React.FC = () => {
  const [istTime, setIstTime] = useState('');
  const [isBusinessHours, setIsBusinessHours] = useState(true);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now);
      const hourStr = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        hour12: false,
      }).format(now);
      const hr = parseInt(hourStr, 10);
      setIstTime(formatted);
      setIsBusinessHours(hr >= 9 && hr <= 21);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-12" />

        {/* Delivery Loop Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500 mb-2">
              How I Work
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              From blank wireframe to resilient production.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[var(--text-secondary)]">
            A calm, repeatable workflow shaped by Agile sprints, automated QA, and
            thoughtful AI-assisted engineering.
          </p>
        </motion.div>

        {/* 4-Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {ENGINEERING_STEPS.map((item, idx) => (
            <SpotlightCard key={item.step} delay={idx * 0.06} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-emerald-500 bg-emerald-500/12 border border-emerald-500/25 rounded-lg px-2 py-0.5">
                  {item.step}
                </span>
                <span className="h-px flex-1 ml-3 bg-gradient-to-r from-emerald-500/40 to-transparent" />
              </div>
              <h3 className="font-display text-base font-bold text-[var(--text-primary)] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.desc}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* Bottom 3-column mini strip: Live IST Clock + Currently Exploring + Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Live Bengaluru Clock */}
          <SpotlightCard className="p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-500">
                <Clock className="h-3.5 w-3.5" />
                BENGALURU · IST
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                  isBusinessHours
                    ? 'bg-emerald-500/12 text-emerald-500 border-emerald-500/25'
                    : 'bg-indigo-500/12 text-indigo-400 border-indigo-500/25'
                }`}
              >
                {isBusinessHours ? 'Good time to chat' : 'Replies by morning'}
              </span>
            </div>
            <p className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums my-1">
              {istTime || '—'}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              UTC +05:30 · Open to interviews &amp; technical deep-dives.
            </p>
          </SpotlightCard>

          {/* Currently Exploring */}
          <SpotlightCard delay={0.05} className="p-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-500 mb-3">
              <Compass className="h-3.5 w-3.5" />
              CURRENTLY EXPLORING
            </span>
            <div className="space-y-2">
              {EXPLORING_NEXT.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between text-xs gap-2"
                >
                  <span className="text-[var(--text-primary)] font-medium truncate">
                    {item.label}
                  </span>
                  <span className="shrink-0 rounded-md bg-[var(--bg-muted)] border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[9.5px] text-emerald-500">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Engineering Quote / Ethos */}
          <SpotlightCard delay={0.1} className="p-5 flex flex-col justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-indigo-400 mb-2">
              <HeartHandshake className="h-3.5 w-3.5" />
              ENGINEERING ETHOS
            </span>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] italic">
              &ldquo;Fast websites respect users&apos; time. Clean code respects
              teammates&apos; sanity. Good tests respect everyone&apos;s
              weekends.&rdquo;
            </p>
            <p className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
              <Sparkles className="h-3 w-3 text-emerald-500" />
              Build for clarity, scale with confidence.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
