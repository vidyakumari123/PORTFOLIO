import React, { useEffect, useMemo, useState } from 'react';

export const AmbientBackground: React.FC = () => {
  const [pointer, setPointer] = useState({ x: 50, y: 20 });

  const stars = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 41 + 7) % 98}%`,
        top: `${(i * 29 + 11) % 94}%`,
        size: i % 3 === 0 ? 3 : 2,
        delay: `${(i * 0.45) % 4}s`,
        color:
          i % 4 === 0
            ? 'var(--c-1)'
            : i % 4 === 1
            ? 'var(--c-2)'
            : i % 4 === 2
            ? 'var(--c-3)'
            : 'var(--c-4)',
      })),
    []
  );

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    let raf = 0;
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setPointer({
          x: (e.clientX / window.innerWidth) * 100,
          y: (e.clientY / window.innerHeight) * 100,
        });
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Architectural dot grid */}
      <div className="bg-dot-grid absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_25%,#000_40%,transparent_100%)]" />

      {/* Top drifting multi-hue aurora */}
      <div
        className="aurora-orb-1 absolute -top-36 left-[12%] h-[500px] w-[620px] rounded-full blur-[120px] opacity-30 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, var(--c-1) 0%, var(--c-2) 55%, transparent 75%)',
        }}
      />
      <div
        className="aurora-orb-2 absolute -top-24 right-[6%] h-[460px] w-[560px] rounded-full blur-[125px] opacity-25 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, var(--c-3) 0%, var(--c-4) 55%, transparent 75%)',
        }}
      />

      {/* Mid-page floating colorful orbs */}
      <div
        className="aurora-orb-3 absolute top-[38%] -left-40 h-[440px] w-[440px] rounded-full blur-[130px] opacity-20 dark:opacity-28"
        style={{
          background:
            'radial-gradient(circle, var(--c-4) 0%, var(--c-3) 60%, transparent 78%)',
        }}
      />
      <div
        className="aurora-orb-1 absolute top-[58%] -right-40 h-[480px] w-[480px] rounded-full blur-[135px] opacity-20 dark:opacity-26"
        style={{
          background:
            'radial-gradient(circle, var(--c-5) 0%, var(--c-1) 58%, transparent 78%)',
        }}
      />
      <div
        className="aurora-orb-2 absolute bottom-[-10%] left-[32%] h-[420px] w-[600px] rounded-full blur-[135px] opacity-18 dark:opacity-24"
        style={{
          background:
            'radial-gradient(circle, var(--c-2) 0%, var(--c-4) 65%, transparent 80%)',
        }}
      />

      {/* Twinkling cosmic accent dots */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full opacity-60 hidden sm:block"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            animationDelay: star.delay,
            boxShadow: `0 0 10px ${star.color}`,
          }}
        />
      ))}

      {/* Dual-tone cursor-following spotlight */}
      <div
        className="hidden md:block absolute inset-0"
        style={{
          background: `radial-gradient(540px circle at ${pointer.x}% ${pointer.y}%, color-mix(in srgb, var(--c-2) 12%, transparent), color-mix(in srgb, var(--c-4) 7%, transparent) 38%, transparent 65%)`,
        }}
      />
    </div>
  );
};
