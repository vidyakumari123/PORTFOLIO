import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-10 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="divider-aurora mb-10" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-500 mb-2">
            03 / Journey
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Experience &amp; Education
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            From computer applications foundations at Patna Women&apos;s College and
            NIT Raipur to shipping production enterprise &amp; public-sector software.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical glowing multi-hue rail */}
          <div className="absolute left-5 sm:left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-emerald-500 via-cyan-400 via-50% via-fuchsia-400 to-amber-400 opacity-75" />

          <div className="space-y-6">
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const isWork = item.type === 'work';
              return (
                <div
                  key={item.id}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Node icon */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className={`absolute left-0 top-5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border shadow-md ${
                      isWork
                        ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-500'
                        : 'bg-indigo-500/12 border-indigo-500/35 text-indigo-400'
                    }`}
                  >
                    {isWork ? (
                      <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                    ) : (
                      <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                    )}
                  </motion.div>

                  <SpotlightCard delay={idx * 0.06} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                            {item.role}
                          </h3>
                          {item.badge && (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                                isWork
                                  ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/25'
                                  : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {item.organization}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1 text-xs text-[var(--text-muted)] font-mono">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isWork ? 'bg-emerald-500' : 'bg-indigo-400'
                            }`}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {item.tech && (
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg bg-[var(--bg-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
