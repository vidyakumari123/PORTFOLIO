import { useCallback, useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp, Palette } from 'lucide-react';
import { AmbientBackground } from './components/AmbientBackground';
import { Certificates } from './components/Certificates';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { EngineeringProcess } from './components/EngineeringProcess';
import { Experience } from './components/Experience';
import {
  ClickSparks,
  ConfettiCanvas,
  MatrixRain,
  TrailingCursor,
  useKonamiCode,
  useTabTitleEasterEgg,
} from './components/FunEffects';
import { Hero } from './components/Hero';
import { ImpactBento } from './components/ImpactBento';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { RecruiterCorner } from './components/RecruiterCorner';
import { RecruiterPlayLab } from './components/RecruiterPlayLab';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';
import { ToastStack, type ToastMessage } from './components/Toast';
import { VidyaAIWidget } from './components/VidyaAIWidget';
import { PROFILE, type ProjectItem } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('vk-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [palette, setPalette] = useState<'aurora' | 'sunset' | 'cyber' | 'mint'>(
    () => {
      if (typeof window === 'undefined') return 'aurora';
      const saved = window.localStorage.getItem('vk-palette');
      return saved === 'aurora' ||
        saved === 'sunset' ||
        saved === 'cyber' ||
        saved === 'mint'
        ? saved
        : 'aurora';
    }
  );
  const [paletteOpen, setPaletteOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [showTop, setShowTop] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [matrixActive, setMatrixActive] = useState(false);

  useTabTitleEasterEgg();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-palette', palette);
    window.localStorage.setItem('vk-theme', theme);
    window.localStorage.setItem('vk-palette', palette);
  }, [theme, palette]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    const onScroll = () => setShowTop(window.scrollY > 520);

    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const pushToast = useCallback(
    (text: string, tone: 'success' | 'info' = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2800);
    },
    []
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const copyText = useCallback(
    async (text: string, message: string) => {
      try {
        await navigator.clipboard.writeText(text);
        pushToast(message, 'success');
      } catch {
        // Fallback for restricted clipboard contexts
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        pushToast(message, 'success');
      }
    },
    [pushToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const celebrate = useCallback(
    (message: string) => {
      setConfettiKey((k) => k + 1);
      pushToast(message, 'success');
    },
    [pushToast]
  );

  const triggerMatrix = useCallback(() => {
    setMatrixActive(true);
    pushToast('Matrix Mode engaged — click anywhere to exit', 'info');
  }, [pushToast]);

  useKonamiCode(() => {
    celebrate('🎮 Konami Code unlocked! 10x Engineer Mode activated!');
    setMatrixActive(true);
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        {/* Scroll progress bar (5-hue aurora) */}
        <motion.div
          style={{
            scaleX: smoothProgress,
            background:
              'linear-gradient(90deg, var(--c-1), var(--c-2), var(--c-3), var(--c-4), var(--c-5))',
          }}
          className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left no-print"
        />

        <AmbientBackground />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommand={() => setCommandOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main className="relative z-10 no-print">
          <Hero
            onCopyEmail={() => copyText(PROFILE.email, 'Email copied to clipboard')}
            onOpenResume={() => setResumeOpen(true)}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
          <ImpactBento />
          <EngineeringProcess />
          <Projects onSelectProject={setSelectedProject} />
          <Experience />
          <Skills onCopy={copyText} />
          <Certificates onCopy={copyText} />
          <RecruiterCorner
            onCopy={copyText}
            onOpenResume={() => setResumeOpen(true)}
          />
          <RecruiterPlayLab
            onCelebrate={celebrate}
            onMatrix={triggerMatrix}
          />
          <Contact onCopy={copyText} />
        </main>

        {/* Modals & Drawers */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <CommandPalette
          open={commandOpen}
          theme={theme}
          onClose={() => setCommandOpen(false)}
          onToggleTheme={toggleTheme}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenAI={() => setAiOpen(true)}
          onSelectProject={setSelectedProject}
          onCopy={copyText}
        />
        <InteractiveTerminal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onToggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onCelebrate={celebrate}
          onMatrix={triggerMatrix}
        />

        {/* Fun Interactive FX Layers */}
        <ConfettiCanvas burstKey={confettiKey} />
        <MatrixRain
          active={matrixActive}
          onDone={() => setMatrixActive(false)}
        />
        <ClickSparks />
        <TrailingCursor />

        {/* Floating Scroll-to-Top button */}
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full surface-solid border-[var(--border-strong)] text-[var(--text-primary)] shadow-lg hover:border-emerald-500/50 hover:text-emerald-500 transition cursor-pointer no-print"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating Live Palette Picker (Bottom Right, expands vertically) */}
        <div className="fixed bottom-5 right-5 z-40 flex flex-col-reverse items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setPaletteOpen((v) => !v)}
            title="Switch live color palette"
            aria-label="Switch live color palette"
            className="flex h-11 w-11 items-center justify-center rounded-full surface-solid border-[var(--border-strong)] text-[var(--text-primary)] shadow-lg hover:scale-105 transition cursor-pointer"
            style={{
              boxShadow: paletteOpen
                ? '0 0 24px color-mix(in srgb, var(--c-4) 45%, transparent)'
                : undefined,
            }}
          >
            <Palette className="h-4 w-4 text-fuchsia-400" />
          </button>
          <AnimatePresence>
            {paletteOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.92 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center gap-2 rounded-full surface-solid border-[var(--border-strong)] p-2 shadow-xl"
              >
                {(
                  [
                    {
                      id: 'aurora',
                      label: 'Aurora',
                      bg: 'linear-gradient(135deg,#10b981,#22d3ee,#818cf8,#ec4899)',
                    },
                    {
                      id: 'sunset',
                      label: 'Sunset',
                      bg: 'linear-gradient(135deg,#f97316,#f43f5e,#ec4899,#a855f7)',
                    },
                    {
                      id: 'cyber',
                      label: 'Cyber',
                      bg: 'linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6,#e879f9)',
                    },
                    {
                      id: 'mint',
                      label: 'Mint',
                      bg: 'linear-gradient(135deg,#10b981,#14b8a6,#84cc16,#f59e0b)',
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    title={`${opt.label} color theme`}
                    onClick={() => {
                      setPalette(opt.id);
                      pushToast(`Switched vibe to ${opt.label} ✨`, 'info');
                    }}
                    className={`h-6 w-6 rounded-full transition-transform cursor-pointer ${
                      palette === opt.id
                        ? 'scale-115 ring-2 ring-white ring-offset-2 ring-offset-[var(--bg-surface)]'
                        : 'hover:scale-110 opacity-85 hover:opacity-100'
                    }`}
                    style={{ background: opt.bg }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <VidyaAIWidget
          open={aiOpen}
          onToggle={() => setAiOpen((v) => !v)}
          onClose={() => setAiOpen(false)}
          onCelebrate={celebrate}
          onMatrix={triggerMatrix}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ToastStack toasts={toasts} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
