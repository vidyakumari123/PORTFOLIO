import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { CERTIFICATES, PROFILE, PROJECTS, RECRUITER_PITCH } from '../data/portfolio';

interface TerminalLine {
  type: 'cmd' | 'out';
  text: string;
}

const QUICK_CMDS = [
  'whoami',
  'metrics',
  'joke',
  'coffee',
  'party',
  'matrix',
  'sudo hire vidya',
  'clear',
];

const TERMINAL_JOKES = [
  'Why do programmers confuse Halloween and Christmas? Because Oct 31 == Dec 25.',
  'My code doesn’t have bugs — it just develops unexpected features.',
  'Debugging: being the detective in a crime movie where you are also the culprit.',
  'There are 10 types of people: those who understand binary, and those who don’t.',
];

interface InteractiveTerminalProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onCelebrate: (message: string) => void;
  onMatrix: () => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  open,
  onClose,
  onToggleTheme,
  onOpenResume,
  onCelebrate,
  onMatrix,
}) => {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      type: 'out',
      text: `Welcome to Vidya Kumari's Interactive Terminal v2.6\nType "help" or click a command chip below to inspect her profile.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const execute = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    let output = '';
    switch (cmd) {
      case 'help':
        output = [
          'Available commands:',
          '  whoami      — About Vidya Kumari & availability',
          '  metrics     — Quantified engineering impact',
          '  experience  — Work & education timeline',
          '  projects    — Case studies with links',
          '  skills      — Technical stack overview',
          '  certs       — Verified certificates & IDs',
          '  pitch       — Copyable 30-second recruiter summary',
          '  contact     — Email, phone & socials',
          '  resume      — Open formatted resume preview',
          '  theme       — Toggle dark/light mode',
          '  joke        — Hear a random developer joke',
          '  coffee      — Pour a virtual cup of chai',
          '  party       — Launch confetti celebration 🎉',
          '  matrix      — Enter Matrix Rain mode',
          '  center-div  — Ancient CSS wisdom',
          '  sudo hire vidya — Try it 😉',
          '  clear       — Clear terminal history',
        ].join('\n');
        break;
      case 'joke':
        output =
          TERMINAL_JOKES[Math.floor(Math.random() * TERMINAL_JOKES.length)];
        break;
      case 'coffee':
      case 'chai':
        output = [
          '    ( (',
          '     ) )',
          '  ........',
          '  |      |]',
          '  \\      /',
          '   `----\'   Fresh masala chai poured! +200% coding speed.',
        ].join('\n');
        break;
      case 'party':
        onCelebrate('Confetti deployed to production! 🎉');
        output = '🎉 Launching confetti burst across viewport... 200 OK!';
        break;
      case 'matrix':
        onClose();
        onMatrix();
        output = 'Entering the Matrix...';
        break;
      case 'center-div':
        output = 'display: grid;\nplace-items: center;\n\nProblem solved in 2 lines. You are welcome. 😎';
        break;
      case 'sudo hire vidya':
        onCelebrate('Permission granted: Offer letter incoming! 🚀');
        output = [
          '[sudo] password for recruiter: ********',
          'ACCESS GRANTED ✓',
          'Initializing onboarding workflow for Vidya Kumari...',
          'Expected start: Immediate / 15 days!',
          'Status: BEST HIRE OF THE YEAR 🚀',
        ].join('\n');
        break;
      case 'whoami':
        output = `${PROFILE.name} — ${PROFILE.title}\nLocation: ${PROFILE.location}\nAvailability: ${PROFILE.availability}\nEducation: MCA, NIT Raipur (GPA 8.19) | BCA, Patna Women's College (8.0)\nFocus: React 19, Next.js 16, TypeScript, Node.js, Azure CI/CD, AI/MCP`;
        break;
      case 'metrics':
        output = [
          '• +35% organic monthly traffic (Core Web Vitals + SSR)',
          '• +40% Playwright E2E test coverage',
          '• 15+ reusable React components & custom hooks',
          '• ~99% automated API abuse blocked (Clerk + Arcjet)',
          '• 5,000+ supplier records synced live with SAP ERP',
          '• ~70% faster interview evaluation with AI feedback',
        ].join('\n');
        break;
      case 'experience':
        output = [
          '1. Grithika Labs India Pvt. Ltd. — SDE (Oct 2023 – Present)',
          '   Bengaluru · Full-stack React/Next.js/Node.js, Azure CI/CD, Docker',
          '2. National Informatics Centre (NIC) — SDE Intern (Jan – Jun 2023)',
          '   Patna · C#, PostgreSQL 15, social audit dashboards (50+ auditors)',
        ].join('\n');
        break;
      case 'projects':
        output = PROJECTS.map(
          (p, i) =>
            `${i + 1}. ${p.title} (${p.category})\n   ${p.subtitle}${
              p.liveUrl ? `\n   Live: ${p.liveUrl}` : ''
            }${p.githubUrl ? `\n   Repo: ${p.githubUrl}` : ''}`
        ).join('\n\n');
        break;
      case 'skills':
        output = [
          'Frontend : React.js, Next.js 16, TypeScript, Redux Toolkit, Zustand, Tailwind v4, MUI, Shadcn',
          'Backend  : Node.js, Express.js, Spring Boot, REST APIs, Prisma, MongoDB, PostgreSQL, Redis',
          'AI & MCP : Claude, Cursor, Model Context Protocol, Prompt Architecture, Azure AI Doc Intel',
          'Cloud/QA : Azure DevOps CI/CD, Docker, Playwright E2E, AWS, Kafka, Clerk, Arcjet, Git',
        ].join('\n');
        break;
      case 'certs':
      case 'certificates':
        output = CERTIFICATES.map(
          (c, i) =>
            `${i + 1}. ${c.title} — ${c.issuer} (${c.date})\n   ID: ${c.credentialId}\n   Signed: ${c.signedBy}`
        ).join('\n\n');
        break;
      case 'pitch':
        output = RECRUITER_PITCH;
        break;
      case 'contact':
        output = `Email   : ${PROFILE.email}\nAlt     : ${PROFILE.altEmail}\nPhone   : ${PROFILE.phone}\nGitHub  : ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}\nResume  : ${PROFILE.resumeDrive}`;
        break;
      case 'resume':
        onOpenResume();
        output = 'Opening formatted Resume Preview modal...';
        break;
      case 'theme':
        onToggleTheme();
        output = 'Toggled color theme.';
        break;
      default:
        output = `Command not found: "${cmd}". Type "help" for available commands.`;
    }

    setLines((prev) => [
      ...prev,
      { type: 'cmd', text: cmd },
      { type: 'out', text: output },
    ]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[86] flex items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive portfolio terminal"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-emerald-500/30 bg-zinc-950 text-zinc-100 shadow-2xl"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/90 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 mr-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                <span className="font-mono text-xs text-zinc-300">
                  vidya@portfolio: ~
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick command chips */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-zinc-900/40 px-4 py-2">
              {QUICK_CMDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => execute(c)}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400/40 transition cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Output history */}
            <div className="h-80 overflow-y-auto p-4 font-mono text-xs leading-relaxed space-y-3">
              {lines.map((line, i) => (
                <div key={i}>
                  {line.type === 'cmd' ? (
                    <p className="text-emerald-400">
                      <span className="text-cyan-400">vidya@portfolio</span>:
                      <span className="text-indigo-400">~</span>$ {line.text}
                    </p>
                  ) : (
                    <pre className="whitespace-pre-wrap text-zinc-300 pl-0.5">
                      {line.text}
                    </pre>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Prompt input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                execute(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-zinc-900/60 px-4 py-3 font-mono text-xs"
            >
              <span className="text-cyan-400 shrink-0">vidya@portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='type "help" and hit enter...'
                className="flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
