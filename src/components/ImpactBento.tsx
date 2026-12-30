import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Bot,
  Cpu,
  Gauge,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { CORE_WEB_VITALS, IMPACT_METRICS, PROFILE } from '../data/portfolio';
import { AnimatedCounter } from './AnimatedCounter';
import { SpotlightCard } from './SpotlightCard';

export const ImpactBento: React.FC = () => {
  const [cwvMode, setCwvMode] = useState<'before' | 'after'>('after');
  const current = CORE_WEB_VITALS[cwvMode];
  const isAfter = cwvMode === 'after';

  return (
    <section id="overview" className="py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-10" />
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-500 mb-2">
              01 / Engineering Impact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Measured outcomes, not just code.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Every architectural decision is anchored in performance, reliability,
            security, and real business velocity.
          </p>
        </motion.div>

        {/* Numeric impact strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
          {IMPACT_METRICS.map((m, idx) => (
            <SpotlightCard key={m.label} delay={idx * 0.05} className="p-4">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-gradient">
                <AnimatedCounter
                  value={m.value}
                  prefix={m.prefix}
                  suffix={m.suffix}
                />
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                {m.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                {m.sub}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Interactive Core Web Vitals simulator */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                  <Gauge className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Core Web Vitals Simulator
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Representative impact of SSR, splitting &amp; bundle tuning
                  </p>
                </div>
              </div>

              {/* Toggle pill */}
              <div className="inline-flex items-center rounded-xl bg-[var(--bg-muted)] p-1 border border-[var(--border-subtle)]">
                {(['before', 'after'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setCwvMode(mode)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                      cwvMode === mode
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cwvMode === mode && (
                      <motion.span
                        layoutId="cwv-toggle"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]"
                      />
                    )}
                    <span className="relative z-10">{mode}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Vitals bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {[
                { key: 'LCP', data: current.lcp, desc: 'Largest Paint' },
                { key: 'CLS', data: current.cls, desc: 'Layout Shift' },
                { key: 'INP', data: current.inp, desc: 'Interaction Delay' },
              ].map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/55 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
                      {item.key}
                    </span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                        isAfter
                          ? 'bg-emerald-500/15 text-emerald-500'
                          : 'bg-amber-500/15 text-amber-500'
                      }`}
                    >
                      {item.data.status}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                    {item.data.value}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mb-2.5">
                    {item.desc}
                  </p>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-500/20">
                    <motion.div
                      animate={{ width: `${item.data.score}%` }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${
                        isAfter
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                          : 'bg-amber-500'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Bundle & Lighthouse strip */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 p-4 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3 shrink-0">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-[3px] font-display text-lg font-bold tabular-nums transition-colors duration-300 ${
                    isAfter
                      ? 'border-emerald-500 text-emerald-500 bg-emerald-500/10'
                      : 'border-amber-500 text-amber-500 bg-amber-500/10'
                  }`}
                >
                  {current.lighthouse}
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Performance Score
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {current.seo}
                  </p>
                </div>
              </div>

              <div className="flex-1 space-y-1.5 sm:pl-4 sm:border-l border-[var(--border-subtle)]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[var(--text-muted)]">
                    JS Bundle Size
                  </span>
                  <span className="font-mono font-semibold text-[var(--text-primary)]">
                    {current.bundle.value}
                    {isAfter && (
                      <span className="ml-1.5 text-emerald-500">(-40%)</span>
                    )}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-zinc-500/20 overflow-hidden">
                  <motion.div
                    animate={{ width: `${current.bundle.pct}%` }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${
                      isAfter
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-500'
                        : 'bg-rose-400/80'
                    }`}
                  />
                </div>
                <ul className="pt-1.5 space-y-1">
                  {current.notes.map((n) => (
                    <li
                      key={n}
                      className="flex items-start gap-1.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      <Zap
                        className={`h-3 w-3 mt-0.5 shrink-0 ${
                          isAfter ? 'text-emerald-500' : 'text-amber-500'
                        }`}
                      />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>

          {/* Right stacked cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* AI-Assisted Engineering Spotlight */}
            <SpotlightCard
              delay={0.08}
              className="p-6 flex-1"
              spotlightColor="rgba(99, 102, 241, 0.14)"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    AI-Native Engineering
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Claude · Cursor · Model Context Protocol (MCP)
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-4">
                I integrate structured prompt architecture and MCP tool workflows
                for rapid prototyping, code reviews, test scaffolding, and safe
                refactors — accelerating delivery without compromising security or
                architecture.
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: Cpu, label: 'MCP Tools', sub: 'Context-aware' },
                  { icon: ShieldCheck, label: 'Safe PRs', sub: 'Test-verified' },
                  { icon: TrendingUp, label: 'Velocity', sub: 'Faster shipping' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 p-2.5 text-center"
                  >
                    <Icon className="h-4 w-4 mx-auto text-indigo-400 mb-1" />
                    <p className="text-[11px] font-semibold text-[var(--text-primary)]">
                      {label}
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)]">{sub}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Quick Snapshot Card */}
            <SpotlightCard delay={0.14} className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-500">
                  <Activity className="h-3.5 w-3.5" />
                  SNAPSHOT
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-500 border border-emerald-500/20">
                  MCA · 8.19 GPA
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">Base</p>
                  <p className="font-medium text-[var(--text-primary)] flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                    Bengaluru, IN
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Notice Period
                  </p>
                  <p className="font-medium text-[var(--text-primary)]">
                    {PROFILE.availability}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Current Role
                  </p>
                  <p className="font-medium text-[var(--text-primary)]">
                    SDE · Grithika Labs
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Roots &amp; Mobility
                  </p>
                  <p className="font-medium text-[var(--text-primary)]">
                    Patna · Relocatable
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
