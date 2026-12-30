import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ---------------- Dynamic Tab Title Easter Egg ---------------- */
export function useTabTitleEasterEgg() {
  useEffect(() => {
    const original = document.title;
    const awayTitles = [
      'Hey! Your next SDE is waiting 👋',
      'Don’t leave — I can center a div! 😭',
      'Still here, sipping chai ☕',
      'npm run hire-vidya 🚀',
    ];
    let idx = 0;

    const onVisibility = () => {
      if (document.hidden) {
        document.title = awayTitles[idx % awayTitles.length];
        idx += 1;
      } else {
        document.title = original;
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      document.title = original;
    };
  }, []);
}

/* ---------------- Konami Code Hook ---------------- */
const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function useKonamiCode(onUnlock: () => void) {
  const indexRef = useRef(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')
      ) {
        return;
      }
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[indexRef.current]) {
        indexRef.current += 1;
        if (indexRef.current === KONAMI.length) {
          indexRef.current = 0;
          onUnlock();
        }
      } else {
        indexRef.current = key === KONAMI[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onUnlock]);
}

/* ---------------- Confetti Burst Canvas ---------------- */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  life: number;
  maxLife: number;
  shape: 'rect' | 'circle';
}

const COLORS = [
  '#10B981',
  '#22D3EE',
  '#818CF8',
  '#F59E0B',
  '#F43F5E',
  '#34D399',
];

export const ConfettiCanvas: React.FC<{ burstKey: number }> = ({
  burstKey,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles: Particle[] = [];
    const count = 95;
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.38;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 11;
      particles.push({
        x: cx + (Math.random() - 0.5) * 160,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 6,
        size: 5 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        life: 0,
        maxLife: 85 + Math.random() * 45,
        shape: Math.random() > 0.35 ? 'rect' : 'circle',
      });
    }

    let raf = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      for (const p of particles) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive = true;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26; // gravity
        p.vx *= 0.99;
        p.rotation += p.vRot;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive) {
        raf = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    raf = requestAnimationFrame(animate);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] no-print"
    />
  );
};

/* ---------------- Matrix Rain Overlay (Easter Egg) ---------------- */
export const MatrixRain: React.FC<{ active: boolean; onDone: () => void }> = ({
  active,
  onDone,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fontSize = 15;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array.from({ length: columns }, () =>
      Math.floor(Math.random() * -30)
    );
    const chars = 'VIDYA01REACTNEXTJS{}<>[]=>MCP$';

    const interval = window.setInterval(() => {
      ctx.fillStyle = 'rgba(7, 7, 9, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#10B981';
      ctx.font = `${fontSize}px JetBrains Mono, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    }, 45);

    const stopTimer = window.setTimeout(onDone, 5200);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(stopTimer);
    };
  }, [active, onDone]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onDone}
          className="fixed inset-0 z-[95] cursor-pointer no-print"
        >
          <canvas ref={canvasRef} className="h-full w-full" />
          <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-emerald-500/40 bg-zinc-950/90 px-4 py-2 font-mono text-xs text-emerald-400 shadow-lg">
            Matrix Mode Active — click anywhere to exit
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Multi-Color Particle Burst Click Sparks ---------------- */
interface ClickSpark {
  id: number;
  x: number;
  y: number;
}

const SPARK_COLORS = ['#10B981', '#22D3EE', '#818CF8', '#EC4899', '#F59E0B', '#34D399'];

export const ClickSparks: React.FC = () => {
  const [sparks, setSparks] = useState<ClickSpark[]>([]);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setSparks((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== id));
      }, 600);
    };

    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[92] no-print"
    >
      <AnimatePresence>
        {sparks.map((s) => (
          <div
            key={s.id}
            style={{ left: s.x, top: s.y }}
            className="absolute"
          >
            {/* Expanding halo ring */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0.9 }}
              animate={{ scale: 2.3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2"
              style={{ borderColor: 'var(--c-4)' }}
            />
            {/* 6 colorful outward sparks */}
            {SPARK_COLORS.map((color, idx) => {
              const angle = (idx / SPARK_COLORS.length) * Math.PI * 2;
              const dx = Math.cos(angle) * 28;
              const dy = Math.sin(angle) * 28;
              return (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: dx, y: dy, scale: 0.2, opacity: 0 }}
                  transition={{ duration: 0.52, ease: 'easeOut' }}
                  style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                  className="absolute -left-1 -top-1 h-2 w-2 rounded-full"
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};

/* ---------------- Smooth Gradient Trailing Cursor Ring (Desktop Only) ---------------- */
export const TrailingCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
      setHovering(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x - (hovering ? 22 : 13),
        y: pos.y - (hovering ? 22 : 13),
        width: hovering ? 44 : 26,
        height: hovering ? 44 : 26,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.35 }}
      className="pointer-events-none fixed top-0 left-0 z-[94] hidden md:block rounded-full p-[1.5px] no-print"
      style={{
        background:
          'linear-gradient(135deg, var(--c-1), var(--c-2), var(--c-3), var(--c-4))',
        opacity: hovering ? 0.9 : 0.55,
      }}
    >
      <div className="h-full w-full rounded-full bg-[var(--bg-page)]/45 backdrop-blur-[1px]" />
    </motion.div>
  );
};
