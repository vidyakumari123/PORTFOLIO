import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from 'lucide-react';
import { CERTIFICATES, PROFILE, PROJECTS } from '../data/portfolio';

/* ---------------- Lightweight Web Audio Chimes (No MP3s needed) ---------------- */
function playChime(type: 'send' | 'receive' | 'party') {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const tone = (freq: number, start: number, dur: number, vol = 0.05) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    };

    if (type === 'send') {
      tone(520, 0, 0.11, 0.04);
      tone(680, 0.05, 0.12, 0.03);
    } else if (type === 'receive') {
      tone(587, 0, 0.14, 0.035);
      tone(880, 0.08, 0.18, 0.03);
    } else {
      tone(523, 0, 0.14, 0.045);
      tone(659, 0.08, 0.14, 0.045);
      tone(784, 0.16, 0.16, 0.045);
      tone(1046, 0.24, 0.28, 0.05);
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

/* ---------------- Clean Text for Natural Speech ---------------- */
function toSpeakableText(raw: string): string {
  return raw
    .replace(/https?:\/\/\S+/g, 'the link shown in chat')
    .replace(/\*\*/g, '')
    .replace(/[•→✓]/g, ', ')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/ID:\s*[A-Z0-9\-/()]+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickPreferredVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred = [
    (v: SpeechSynthesisVoice) =>
      v.lang.toLowerCase().includes('en-in') &&
      /female|neerja|heera|veena|google/i.test(v.name),
    (v: SpeechSynthesisVoice) => v.lang.toLowerCase().includes('en-in'),
    (v: SpeechSynthesisVoice) =>
      v.lang.toLowerCase().startsWith('en') &&
      /aria|jenny|samantha|zira|google uk english female|victoria|female/i.test(
        v.name
      ),
    (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith('en'),
  ];

  for (const matcher of preferred) {
    const found = voices.find(matcher);
    if (found) return found;
  }
  return voices[0];
}

interface ChatMessage {
  id: number;
  role: 'ai' | 'user';
  text: string;
  tag?: string;
}

const QUICK_PROMPTS = [
  'Why React?',
  'Why Next.js?',
  'Why TypeScript?',
  'Why Node & DBs?',
  'Why Playwright?',
  'Why Azure & Docker?',
  'Do you really know AI?',
  'Why hire Vidya?',
  'Tell me a joke',
  'Certificates',
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    role: 'ai',
    tag: 'MCP · Resume-Grounded',
    text: `Hey! 👋 I'm Vidya AI — her slightly over-caffeinated digital twin, grounded directly in her resume & projects.\n\nTry asking **"Why React?"**, **"Why Next.js?"**, **"Why Playwright?"**, **"Why MongoDB?"**, **"Do you really know AI?"**, or ask for a joke!`,
  },
];

interface ReplyResult {
  text: string;
  tag?: string;
  effect?: 'confetti' | 'matrix' | 'resume';
}

function generateReply(raw: string): ReplyResult {
  const q = raw.toLowerCase();

  // --- Specific Resume-Grounded Skill Deep-Dives ---

  // React / Hooks / Redux / Zustand
  if (
    q.includes('react') ||
    q.includes('hook') ||
    q.includes('redux') ||
    q.includes('zustand')
  ) {
    return {
      tag: 'Resume Match · React',
      text: `Why React? Because Vidya doesn't just render divs — she ships production systems with it! ⚛️\n\n• Grithika Labs (2.6+ yrs): Built 15+ reusable React.js components & custom hooks (useDebounce, usePagination, useAuth) with Material UI & Redux Toolkit, speeding up sprint delivery across 5+ engineers.\n• Prept (AI Mock Interviews): Engineered real-time interview rooms in React 19 + Stream SDK with WCAG 2.1 AA Shadcn UI.\n• Vendor Portal & SAP: Built live React/TS PO dashboards synced across 5,000+ supplier records (−60% reconciliation time).\n• AI Invoice Platform: Reusable upload, validation & multi-step approval workflows.\n\nBonus: She actually knows when NOT to abuse useEffect. 😄`,
    };
  }

  // Next.js / SSR / RSC / Core Web Vitals / SEO / Performance
  if (
    q.includes('next') ||
    q.includes('ssr') ||
    q.includes('rsc') ||
    q.includes('vital') ||
    q.includes('lcp') ||
    q.includes('cls') ||
    q.includes('inp') ||
    q.includes('seo') ||
    q.includes('perf') ||
    q.includes('bundle')
  ) {
    return {
      tag: 'Resume Match · Next.js & Perf',
      text: `Why Next.js & Performance? Because slow apps lose users (and Google rankings)! ⚡\n\n• Grithika Labs: Optimized Core Web Vitals (LCP, CLS, INP) using SSR, bundle optimization & route-level code splitting — lifting SEO from page 2 to top 5 and driving +35% organic monthly traffic.\n• Prept (Next.js 16): Used Server Components (RSC) + optimized client rendering to shrink the client JS bundle by ~40% while keeping pages WCAG 2.1 AA compliant.\n\nThink of her as the friend who checks Lighthouse before checking Instagram. 😎`,
    };
  }

  // TypeScript / JavaScript / ES6 / LearnTube
  if (
    q.includes('typescript') ||
    q.includes('javascript') ||
    q.includes('es6') ||
    q.match(/\b(ts|js)\b/)
  ) {
    return {
      tag: 'Resume Match · TS / JS',
      text: `Why TypeScript & JavaScript? Fewer "cannot read properties of undefined" at 2 AM! 🛡️\n\n• Grithika Labs: Daily ES6+ & strict TypeScript across React UIs, Redux Toolkit state, custom hooks & API contracts.\n• Vendor Portal & Invoice Platform: Typed SAP ERP payloads & multi-step approval schemas across 5,000+ records.\n• Verified Credential: Holds the LearnTube.ai P.E.A.K.S. JavaScript & CSS Certificate (ID: LT-G4G6-PXMH) — assessed in real job scenarios!\n\nJavaScript gives her speed; TypeScript keeps her weekends safe.`,
    };
  }

  // Tailwind / Material UI / Shadcn / CSS / Figma / Accessibility / WCAG
  if (
    q.includes('tailwind') ||
    q.includes('material') ||
    q.includes('mui') ||
    q.includes('shadcn') ||
    q.includes('figma') ||
    q.includes('wcag') ||
    q.includes('accessib') ||
    q.includes('sass') ||
    q.includes('css') ||
    q.includes('center') ||
    q.includes('div')
  ) {
    return {
      tag: 'Resume Match · UI & CSS',
      text: `Why Tailwind, MUI & Shadcn? Because users judge your product in 50 milliseconds! 🎨\n\n• Grithika Labs: Converted Figma wireframes into responsive, cross-browser Material UI + ES6+ interfaces with mobile-first design.\n• Prept: Built an accessible Tailwind v4 + Shadcn UI hitting WCAG 2.1 AA compliance across interactive elements.\n• Verified: LearnTube.ai P.E.A.K.S. JavaScript & CSS Certified (ID: LT-G4G6-PXMH).\n\nAnd yes, centering a div takes her 2 lines: display: grid; place-items: center; 💅`,
    };
  }

  // Playwright / Testing / E2E / QA
  if (
    q.includes('playwright') ||
    q.includes('test') ||
    q.includes('e2e') ||
    q.includes('qa') ||
    q.includes('regress')
  ) {
    return {
      tag: 'Resume Match · Playwright QA',
      text: `Why Playwright? Because "it works on my machine" is not a deployment strategy! 🧪\n\n• Grithika Labs: Implemented an end-to-end Playwright testing framework from scratch — raising automated test coverage by +40% and slashing production regressions.\n• Result: Faster, safer PR merges across an Agile team of 5+ engineers.\n\nBugs officially fear her CI pipeline. 🪲`,
    };
  }

  // Node.js / Express.js / REST APIs / Axios
  if (
    q.includes('node') ||
    q.includes('express') ||
    q.includes('backend') ||
    q.includes('rest') ||
    q.includes('api') ||
    q.includes('axios')
  ) {
    return {
      tag: 'Resume Match · Node & APIs',
      text: `Why Node.js & Express.js? Full-stack velocity with one language across the wire! ⚙️\n\n• Grithika Labs: Built & maintained RESTful APIs with Node.js, Express.js & MongoDB, integrating frontend-backend data flow cleanly via Axios.\n• Vendor Portal & SAP Integration: Built secured Express APIs (JWT/RBAC + schema validation) syncing live with SAP ERP at ~99.9% uptime.\n• AI Invoice Platform: Designed scalable Node/Express APIs handling batch invoice upload, validation & multi-step approvals.`,
    };
  }

  // Databases: MongoDB / PostgreSQL / Prisma / MySQL / Redis
  if (
    q.includes('mongo') ||
    q.includes('postgres') ||
    q.includes('prisma') ||
    q.includes('mysql') ||
    q.includes('redis') ||
    q.includes('sql') ||
    q.includes('database') ||
    q.includes('db')
  ) {
    return {
      tag: 'Resume Match · Databases',
      text: `Why MongoDB, PostgreSQL & Prisma? Right tool for the right data shape! 🗄️\n\n• MongoDB (AI Invoice Platform & Grithika): Optimized queries & compound indexing to slash API latency under heavy batch invoice loads.\n• PostgreSQL 15 + Prisma (Prept): Type-safe schema & webhook-driven DB sync for real-time interview bookings.\n• PostgreSQL 15 (NIC Patna): Powered automated social audit validation across 3 rural development schemes (−35% processing time).\n• Also experienced with MySQL & Redis caching concepts.`,
    };
  }

  // Security / JWT / RBAC / Auth / Clerk / Arcjet / Stream
  if (
    q.includes('auth') ||
    q.includes('jwt') ||
    q.includes('rbac') ||
    q.includes('security') ||
    q.includes('clerk') ||
    q.includes('arcjet') ||
    q.includes('stream') ||
    q.includes('webhook')
  ) {
    return {
      tag: 'Resume Match · Security & Auth',
      text: `Why JWT, RBAC, Clerk & Arcjet? Because unguarded APIs attract bots faster than free pizza! 🔐\n\n• Grithika Labs: Developed JWT authentication & Role-Based Access Control (Admin, Manager, Viewer) for enterprise user-management workflows.\n• Prept: Paired Clerk RBAC + webhook DB sync with Arcjet rate limiting & bot shielding — blocking ~99% of automated API abuse!\n• Stream SDK: Powered real-time interview video/audio rooms inside Prept.`,
    };
  }

  // Azure / CI/CD / Docker / DevOps / Git / GitHub / AWS / Kafka
  if (
    q.includes('azure') ||
    q.includes('docker') ||
    q.includes('ci/cd') ||
    q.includes('cicd') ||
    q.includes('devops') ||
    q.includes('pipeline') ||
    q.includes('github action') ||
    q.includes('aws') ||
    q.includes('kafka') ||
    q.includes('linux')
  ) {
    return {
      tag: 'Resume Match · Cloud & CI/CD',
      text: `Why Azure DevOps & Docker? So deployments feel boring (in the best way)! ☁️\n\n• Grithika Labs: Automated build, test & deploy workflows with Azure DevOps CI/CD, GitHub Actions & Docker.\n• Vendor Portal & SAP: Containerized services + Azure CI/CD sped up releases by ~30% at ~99.9% uptime.\n• AI Invoice Platform: Scheduled Azure Functions + Azure AI Document Intelligence for high-volume PDF extraction.\n• Also familiar with AWS, Kafka & Linux CLI.`,
    };
  }

  // C# / Visual Studio / GovTech
  if (q.includes('c#') || q.includes('csharp') || q.includes('visual studio')) {
    return {
      tag: 'Resume Match · C# & NIC',
      text: `Why C#? Real-world public-sector impact! 🏛️\n\n• National Informatics Centre (NIC), Patna (Jan–Jun 2023): Engineered C# backend modules in Visual Studio 2022 with PostgreSQL 15 for the Social Audit Society Portal (Rural Development Dept., Bihar).\n• Cut manual audit processing time by 35% across 3 rural schemes, supporting 50+ government auditors! (Ref: NIC (BRSC)/DGRC/TRAIN/125/2023)`,
    };
  }

  // Java / Python / Spring Boot / C
  if (
    q.includes('java') ||
    q.includes('python') ||
    q.includes('spring')
  ) {
    return {
      tag: 'Resume Match · Languages',
      text: `Beyond her JS/TS core, Vidya brings strong CS versatility from NIT Raipur (MCA, 8.19 GPA):\n• Java & Spring Boot for OOP, DSA & backend service fundamentals\n• Python for scripting & AI tooling exploration\n• C & C# (C# shipped in production during her NIC Patna internship!)`,
    };
  }

  // AI / Claude / Cursor / MCP
  if (
    q.includes('know ai') ||
    q.includes('mcp') ||
    q.includes('claude') ||
    q.includes('cursor') ||
    q.includes('prompt') ||
    q.includes('llm') ||
    q.includes('agent') ||
    (q.includes('ai') && !q.includes('email') && !q.includes('chai'))
  ) {
    return {
      tag: 'AI Workflow · Verified',
      text: `Oh yes, I speak fluent AI! 🤖✨\n\nVidya uses modern AI-assisted engineering daily:\n• Claude & Cursor at Grithika Labs for architecture reviews, rapid prototyping & safe refactors\n• Model Context Protocol (MCP) for context-aware dev workflows\n• Prompt Architecture (specs → typed code → Playwright tests)\n• Built Prept (AI mock interview feedback engine, ~70% faster evaluations) & integrated Azure AI Document Intelligence for PDF invoice extraction\n\nPlot twist: AI doesn't replace thinking — it just eliminates boring boilerplate. 😎`,
    };
  }

  // Why hire / pitch
  if (
    q.includes('why hire') ||
    q.includes('strength') ||
    q.includes('pitch') ||
    q.includes('about') ||
    q.includes('who is')
  ) {
    return {
      tag: 'ROI Snapshot',
      text: `Short version? High impact, zero drama. 🚀\n\n• +35% organic monthly traffic via Core Web Vitals & SSR\n• +40% Playwright E2E coverage (bugs cry when they see her)\n• 15+ reusable React components & hooks\n• Azure DevOps CI/CD + Docker + SAP ERP integrations\n• NIT Raipur MCA (8.19 GPA) & nearly 3 yrs at Grithika Labs\n\nPlus, she brings masala chai energy to sprint planning.`,
      effect: 'confetti',
    };
  }

  // Projects / Prept / SAP / Invoice
  if (
    q.includes('project') ||
    q.includes('prept') ||
    q.includes('sap') ||
    q.includes('vendor') ||
    q.includes('invoice')
  ) {
    const prept = PROJECTS[0];
    return {
      tag: 'Case Studies',
      text: `Vidya's greatest hits:\n\n1. ${prept.title} — Real-time AI Mock Interview Platform (Next.js 16, React 19, Stream, Prisma, Clerk, Arcjet)\n   → ~70% faster evaluations, ~99% API abuse blocked, ~40% smaller bundle!\n   Live: ${prept.liveUrl}\n2. Vendor Portal & SAP Integration — 5,000+ suppliers synced live, ~80% faster onboarding\n3. AI Invoice Processing — Azure AI Doc Intel + Azure Functions + indexed MongoDB\n4. NIC Social Audit Suite — C# + PG 15 used by 50+ govt. auditors`,
    };
  }

  // Certificates
  if (q.includes('certif') || q.includes('award') || q.includes('badge')) {
    return {
      tag: 'Verified Credentials',
      text: `Both shiny & verified! 🏅\n\n${CERTIFICATES.map(
        (c, i) => `${i + 1}. ${c.title} — ${c.issuer} (${c.date})\n   ID: ${c.credentialId}`
      ).join('\n')}\n\nScroll to section 05 ("Certificates") to inspect them full-size!`,
    };
  }

  // Experience / Grithika / NIC
  if (
    q.includes('exp') ||
    q.includes('work') ||
    q.includes('job') ||
    q.includes('grithika') ||
    q.includes('nic') ||
    q.includes('company')
  ) {
    return {
      tag: 'Career Log',
      text: `• Grithika Labs India Pvt. Ltd. — SDE (Oct 2023 – Present · 2.6+ yrs)\n  React, Next.js, TypeScript, Node.js, Express, MongoDB, Playwright, Azure CI/CD & Docker.\n• National Informatics Centre (NIC), Patna — Intern (Jan – Jun 2023)\n  C#, PostgreSQL 15 & gap-analysis dashboards for 50+ auditors.\n\nBasically: from GovTech reliability to startup-speed product delivery!`,
    };
  }

  // Skills / Tech
  if (
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('react') ||
    q.includes('next') ||
    q.includes('node') ||
    q.includes('typescript')
  ) {
    return {
      tag: 'Tech Radar',
      text: `Her daily toolbox:\n• Frontend: React 19, Next.js 16, TypeScript, Redux Toolkit, Zustand, Tailwind v4, MUI, Shadcn\n• Backend: Node.js, Express.js, REST APIs, MongoDB, PostgreSQL, Prisma, Spring Boot, Redis\n• AI/MCP: Claude, Cursor, MCP, Prompt Architecture, Azure AI Doc Intel\n• Cloud/QA: Azure DevOps CI/CD, Docker, Playwright E2E, AWS, GitHub Actions, Clerk, Arcjet`,
    };
  }

  // Education
  if (
    q.includes('edu') ||
    q.includes('college') ||
    q.includes('mca') ||
    q.includes('bca') ||
    q.includes('nit') ||
    q.includes('gpa')
  ) {
    return {
      tag: 'Academics',
      text: `• NIT Raipur — Master of Computer Applications (2020–2023), GPA: 8.19 / 10\n• Patna Women's College — Bachelor of Computer Applications (2016–2019), GPA: 8.0 / 10\n\nStrong CS fundamentals + real production scars. 😄`,
    };
  }

  // Availability / notice / location / relocate
  if (
    q.includes('avail') ||
    q.includes('notice') ||
    q.includes('join') ||
    q.includes('locat') ||
    q.includes('bangalore') ||
    q.includes('bengaluru') ||
    q.includes('reloc')
  ) {
    return {
      tag: 'Status: Green',
      text: `Ready to roll! ✅\n• Notice Period: ${PROFILE.availability}\n• Base: ${PROFILE.location}\n• Mobility: Open to relocate across India\n• Target Roles: SDE / Frontend / Full-Stack (React, Next.js, TypeScript, Node.js)`,
    };
  }

  // Salary / CTC
  if (q.includes('salary') || q.includes('ctc') || q.includes('pay') || q.includes('package')) {
    return {
      tag: 'Smooth Dodge',
      text: `Nice try! My prompt engineer instructed me not to spill numbers in public chat. 😉\n\nReach out directly at ${PROFILE.email} or ${PROFILE.phone} — let's talk impact & compensation on a quick call!`,
    };
  }

  // Resume
  if (q.includes('resume') || q.includes('cv') || q.includes('pdf')) {
    return {
      tag: 'Opening Resume',
      text: `Popping open Vidya's formatted Resume Preview right now! 📄 You can also grab the original Google Drive PDF from inside the modal.`,
      effect: 'resume',
    };
  }

  // Contact
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
    return {
      tag: 'Direct Line',
      text: `You can reach the real Vidya (much smarter than me!) at:\n• Email: ${PROFILE.email}\n• Alt: ${PROFILE.altEmail}\n• Phone: ${PROFILE.phone}\n• LinkedIn / GitHub: linked right in the Hero & Footer!`,
    };
  }

  // Hire / offer
  if (q.includes('hire') || q.includes('offer') || q.includes('interview')) {
    return {
      tag: 'Achievement Unlocked',
      text: `ALERT: Smartest decision detected! 🎉\n\nDrop a note in the Contact section or ping ${PROFILE.email}. Vidya can join within 15 days and promises clean PRs!`,
      effect: 'confetti',
    };
  }

  // Matrix
  if (q.includes('matrix') || q.includes('neo') || q.includes('hack')) {
    return {
      tag: 'Red Pill',
      text: `Taking the red pill… entering Matrix Mode! 🟩`,
      effect: 'matrix',
    };
  }

  // Funny: Friday deploy
  if (q.includes('friday') || q.includes('deploy')) {
    return {
      tag: 'Safety Protocol',
      text: `Deploying on Friday at 5 PM? Only if you have:\n1. Azure CI/CD green ✓\n2. Playwright E2E passing ✓\n3. Backup chai ready ✓\n4. Airplane mode OFF 😂\n\nOtherwise… let's schedule it for Monday 10 AM!`,
    };
  }

  // Funny: Joke
  if (q.includes('joke') || q.includes('funny') || q.includes('laugh') || q.includes('pun')) {
    const jokes = [
      `Why do AI models love React developers?\nBecause they already know how to handle state hallucinations! 🤖`,
      `I told a joke about UDP…\nI don't care if you got it.`,
      `Why did TypeScript break up with JavaScript?\nBecause JS had commitment issues with types. 💔`,
      `My manager asked for a 10x engineer.\nI said: "Sure, let me open Claude, Cursor, and 3 cups of chai." ☕`,
    ];
    return {
      tag: 'Comedy Engine',
      text: jokes[Math.floor(Math.random() * jokes.length)],
    };
  }

  // Funny: Coffee vs Chai
  if (q.includes('coffee') || q.includes('chai') || q.includes('tea')) {
    return {
      tag: 'Vital Fuel',
      text: `Masala chai > espresso, though both compile cleanly into production React components. ☕✨`,
    };
  }

  // Funny: Weakness / Bug
  if (q.includes('weakness') || q.includes('bug')) {
    return {
      tag: 'Honest Mode',
      text: `Weakness: refuses to stop tweaking CSS animations at 2 AM until they hit 60fps. (Evidence: this very website 😄)\nAlso allergic to untested PRs.`,
    };
  }

  // Funny: Are you real AI?
  if (q.includes('real ai') || q.includes('chatgpt') || q.includes('human') || q.includes('robot')) {
    return {
      tag: 'Confession',
      text: `Full transparency: I'm a zero-latency, zero-API-cost, 100%-handcrafted AI persona running right in your browser — engineered by Vidya to prove she knows UX, AI workflows, AND has a sense of humor! 🎭`,
    };
  }

  // Funny: Tabs vs Spaces
  if (q.includes('tab') || q.includes('space')) {
    return {
      tag: 'Diplomacy',
      text: `2 spaces in Prettier, zero arguments in PR review. Peace in the repo. ✌️`,
    };
  }

  // Greeting
  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return {
      tag: '👋 Hello',
      text: `Hey there! Try asking me:\n• "Do you really know AI?"\n• "Tell me a joke"\n• "Deploy on Friday?"\n• "Why hire Vidya?"`,
    };
  }

  // Witty fallback
  return {
    tag: 'Thinking Hard',
    text: `Ooh, great question — I almost hallucinated an answer, then remembered Vidya taught me better! 😅\n\nTry asking about her **AI/MCP skills**, **projects (Prept)**, **certificates**, **experience**, **availability**, or say **"Tell me a joke"**!`,
  };
}

interface VidyaAIWidgetProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onCelebrate: (msg: string) => void;
  onMatrix: () => void;
  onOpenResume: () => void;
}

export const VidyaAIWidget: React.FC<VidyaAIWidgetProps> = ({
  open,
  onToggle,
  onClose,
  onCelebrate,
  onMatrix,
  onOpenResume,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [micSupported, setMicSupported] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  const speakText = (msgId: number, rawText: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    stopSpeaking();

    const clean = toSpeakableText(rawText);
    if (!clean) return;

    const utter = new SpeechSynthesisUtterance(clean);
    const voice = pickPreferredVoice();
    if (voice) utter.voice = voice;
    utter.rate = 1.03;
    utter.pitch = 1.06;
    utter.volume = 0.95;

    utter.onstart = () => setSpeakingId(msgId);
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);

    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    setSpeechSupported(
      typeof window !== 'undefined' && 'speechSynthesis' in window
    );
    const w = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    setMicSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // Preload available voices in Chrome/Edge
      window.speechSynthesis.getVoices();
      const onVoices = () => window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
        window.speechSynthesis.cancel();
      };
    }
  }, []);

  useEffect(() => {
    if (!open) {
      stopSpeaking();
      recognitionRef.current?.stop();
      setListening(false);
    }
  }, [open]);

  const toggleMic = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: {
          results: ArrayLike<ArrayLike<{ transcript: string }>>;
        }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: {
          results: ArrayLike<ArrayLike<{ transcript: string }>>;
        }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Rec) return;

    stopSpeaking();
    const rec = new Rec();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) {
        sendMessage(transcript);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  useEffect(() => {
    const t = window.setTimeout(() => setShowHint(false), 9000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (open) {
      setShowHint(false);
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text || typing) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: 'user',
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    if (voiceEnabled) playChime('send');

    const delay = 480 + Math.random() * 420;
    window.setTimeout(() => {
      const reply = generateReply(text);
      const aiId = Date.now() + 1;
      setMessages((prev) => [
        ...prev,
        {
          id: aiId,
          role: 'ai',
          text: reply.text,
          tag: reply.tag,
        },
      ]);
      setTyping(false);

      if (voiceEnabled) {
        playChime(reply.effect === 'confetti' ? 'party' : 'receive');
        if (speechSupported) {
          speakText(aiId, reply.text);
        }
      }

      if (reply.effect === 'confetti') {
        onCelebrate('Vidya AI approves this message! 🎉');
      } else if (reply.effect === 'matrix') {
        window.setTimeout(onMatrix, 450);
      } else if (reply.effect === 'resume') {
        window.setTimeout(onOpenResume, 500);
      }
    }, delay);
  };

  return (
    <div className="fixed bottom-5 right-20 z-50 no-print">
      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-4 left-4 sm:left-auto sm:right-5 sm:w-[390px] overflow-hidden rounded-3xl surface-solid border-[var(--border-strong)] shadow-2xl flex flex-col max-h-[72vh]"
            style={{
              boxShadow:
                '0 25px 60px -15px rgba(0,0,0,0.65), 0 0 36px -12px color-mix(in srgb, var(--c-3) 45%, transparent)',
            }}
          >
            {/* Aurora Top Hairline */}
            <div
              className="h-[3px] w-full shrink-0"
              style={{
                background:
                  'linear-gradient(90deg, var(--c-1), var(--c-2), var(--c-3), var(--c-4), var(--c-5))',
              }}
            />

            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95">
              <div className="flex items-center gap-2.5">
                <div
                  className="relative flex h-9 w-9 items-center justify-center rounded-xl text-zinc-950 shadow-md"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--c-1), var(--c-2), var(--c-3), var(--c-4))',
                  }}
                >
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[var(--bg-surface)]" />
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                      Vidya AI
                    </span>
                    <span className="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-indigo-400">
                      MCP
                    </span>
                  </div>
                  <p className="text-[10.5px] text-[var(--text-muted)] flex items-center gap-1.5">
                    {speakingId !== null ? (
                      <>
                        <span className="inline-flex items-end gap-[2px] h-2.5">
                          <span className="w-[2px] h-2 bg-emerald-400 rounded-full animate-pulse" />
                          <span className="w-[2px] h-2.5 bg-cyan-400 rounded-full animate-pulse [animation-delay:120ms]" />
                          <span className="w-[2px] h-1.5 bg-fuchsia-400 rounded-full animate-pulse [animation-delay:220ms]" />
                        </span>
                        <span className="text-emerald-400 font-medium">
                          Speaking…
                        </span>
                      </>
                    ) : (
                      'Running on chai & Claude prompts'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    if (voiceEnabled) {
                      stopSpeaking();
                      setVoiceEnabled(false);
                    } else {
                      setVoiceEnabled(true);
                      playChime('receive');
                    }
                  }}
                  title={
                    voiceEnabled
                      ? 'Mute AI voice & sound'
                      : 'Enable AI voice & sound'
                  }
                  aria-label={
                    voiceEnabled
                      ? 'Mute AI voice & sound'
                      : 'Enable AI voice & sound'
                  }
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition cursor-pointer ${
                    voiceEnabled
                      ? 'text-emerald-500 bg-emerald-500/12 hover:bg-emerald-500/20'
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)]'
                  }`}
                >
                  {voiceEnabled ? (
                    <Volume2 className="h-3.5 w-3.5" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setMessages(INITIAL_MESSAGES);
                  }}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] transition cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Vidya AI"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] transition cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-[240px]">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  {msg.role === 'ai' && (
                    <div className="mb-1 flex items-center gap-2 px-1">
                      {msg.tag && (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-emerald-500">
                          <Sparkles className="h-2.5 w-2.5" />
                          {msg.tag}
                        </span>
                      )}
                      {speechSupported && (
                        <button
                          type="button"
                          onClick={() =>
                            speakingId === msg.id
                              ? stopSpeaking()
                              : speakText(msg.id, msg.text)
                          }
                          title={
                            speakingId === msg.id
                              ? 'Stop speaking'
                              : 'Speak this reply'
                          }
                          className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[9px] border transition cursor-pointer ${
                            speakingId === msg.id
                              ? 'border-rose-400/40 bg-rose-500/12 text-rose-400'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-emerald-500 hover:border-emerald-500/35'
                          }`}
                        >
                          {speakingId === msg.id ? (
                            <>
                              <Square className="h-2 w-2 fill-current" />
                              Stop
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-2.5 w-2.5" />
                              Speak
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  )}
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'btn-aurora font-medium rounded-br-sm'
                        : 'bg-[var(--bg-muted)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[var(--bg-muted)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 animate-bounce [animation-delay:240ms]" />
                    <span className="ml-1 font-mono text-[10px] text-[var(--text-muted)]">
                      thinking…
                    </span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick prompts */}
            <div className="flex gap-1.5 overflow-x-auto px-3.5 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-muted)]/35">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--text-secondary)] hover:border-indigo-400/50 hover:text-[var(--text-primary)] transition cursor-pointer whitespace-nowrap"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  listening
                    ? 'Listening… speak now!'
                    : 'Ask about AI, projects, or jokes...'
                }
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/70 px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-indigo-400 focus:outline-none transition"
              />
              {micSupported && (
                <button
                  type="button"
                  onClick={toggleMic}
                  title={listening ? 'Stop listening' : 'Ask with your voice'}
                  aria-label={
                    listening ? 'Stop listening' : 'Ask with your voice'
                  }
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition cursor-pointer ${
                    listening
                      ? 'border-rose-500 bg-rose-500/20 text-rose-400 animate-pulse'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:border-emerald-500/40 hover:text-emerald-500'
                  }`}
                >
                  {listening ? (
                    <MicOff className="h-4 w-4" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                </button>
              )}
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="btn-aurora flex h-9 w-9 shrink-0 items-center justify-center rounded-xl disabled:opacity-40 transition cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Teaser speech bubble */}
      <AnimatePresence>
        {!open && showHint && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            onClick={onToggle}
            className="hidden sm:flex absolute bottom-14 right-0 w-max items-center gap-1.5 rounded-2xl rounded-br-sm surface-solid border-indigo-400/40 px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] shadow-xl cursor-pointer"
          >
            <Wand2 className="h-3 w-3 text-fuchsia-400" />
            Psst! Ask my AI clone 😄
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle Vidya AI Assistant"
        className="btn-aurora relative flex h-11 items-center gap-2 rounded-full px-4 text-xs font-bold shadow-xl cursor-pointer"
        style={{
          boxShadow:
            '0 8px 28px -6px color-mix(in srgb, var(--c-3) 55%, transparent)',
        }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-zinc-950/60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-zinc-950" />
        </span>
        <Bot className="h-4 w-4" />
        <span>Ask Vidya AI</span>
      </motion.button>
    </div>
  );
};
