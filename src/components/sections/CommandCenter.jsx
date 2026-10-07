import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal as TerminalIcon,
  Activity,
  Cpu,
  Flame,
  Shield,
  Radio,
  Sparkles,
  Play,
  RotateCcw,
  Zap,
  Target,
  GraduationCap,
  FolderGit2,
  BrainCircuit,
  CheckCircle2,
  ArrowUpRight,
  TrendingUp,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { profileData } from '../../data/profile';
import { skillsList } from '../../data/skills';
import { projectsData } from '../../data/projects';
import { academicData } from '../../data/academicData';

const INITIAL_LOGS = [
  "UTKARSH OS COMMAND CENTER // KERNEL v2.0.4",
  "Type 'help' to view executable directives, or 'mission' to inspect active goals.",
];

export default function CommandCenter({ soundEffects }) {
  const [terminalLogs, setTerminalLogs] = useState(INITIAL_LOGS);
  const [terminalInput, setTerminalInput] = useState('');
  const [systemLoad, setSystemLoad] = useState(42);
  const terminalBottomRef = useRef(null);

  // Periodic subtle system fluctuation for living HUD feel
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLoad(38 + Math.floor(Math.sin(Date.now() / 2000) * 8 + Math.random() * 4));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    if (soundEffects?.playTerminalKey) soundEffects.playTerminalKey();

    let responses = [];
    responses.push(`> ${terminalInput}`);

    switch (cmd) {
      case 'help':
        responses.push(
          "AVAILABLE DIRECTIVES:",
          "  whoami      - Inspect operator identity and academic level",
          "  mission     - Inspect active developmental objectives",
          "  skills      - List all registered weapons in the tech arsenal",
          "  projects    - List active forged repositories and systems",
          "  stats       - Output verified academic and arena benchmarks",
          "  academics   - Output AKTU and Mirai SGPA progression",
          "  contact     - Display transmission communication coordinates",
          "  clear       - Purge terminal buffer",
          "  sudo        - Request root developer clearance",
          "  matrix      - Trigger cyber matrix simulation protocol"
        );
        break;

      case 'whoami':
        responses.push(
          `OPERATOR: ${profileData.name}`,
          `ROLE: ${profileData.role}`,
          `LOCATION: ${profileData.location}`,
          `ACADEMIC BASE: ${profileData.college} (${profileData.university})`,
          `CURRENT MISSION: ${profileData.mission}`,
          `TAGLINE: "${profileData.tagline}"`
        );
        break;

      case 'mission':
        responses.push(
          "CURRENT MISSION DIRECTIVE:",
          "  • Objective: Become a stronger CSE-AI/ML developer",
          "  • Level: YEAR 2",
          "  • Core Focus: C++, DSA, React, Node.js, AI/ML, Full Stack Development",
          "  • Status: ACTIVE"
        );
        break;

      case 'skills':
        responses.push(
          "ARSENAL INVENTORY:",
          ...skillsList.map(s => `  • [${s.level.toUpperCase()}] ${s.name} (${s.learningPeriod})`)
        );
        break;

      case 'projects':
        responses.push(
          "FORGED REPOSITORIES:",
          ...projectsData.map(p => `  • ${p.title} [${p.status}]`)
        );
        break;

      case 'stats':
      case 'academics':
        responses.push(
          "AUTHENTICATED ACADEMIC & ARENA BENCHMARKS:",
          "  • Class 10th Board: 87.4%",
          "  • Class 12th Board: 89.2%",
          "  • JEE Main Percentile: 90.0%",
          "  • JEE Advanced: Attempted — Not Qualified",
          "  • AKTU SGPA: Sem 1 = 7.5 | Sem 2 = 6.9",
          "  • Mirai Track SGPA: Sem 1 = 6.2 | Sem 2 = 8.0 (+1.8 Jump)"
        );
        break;

      case 'contact':
        responses.push(
          "TRANSMISSION FREQUENCIES:",
          `  • Email: ${profileData.contact.email}`,
          `  • Location: ${profileData.location}`,
          `  • GitHub: https://github.com/utkarshpatwa393-sys`,
          `  • LinkedIn: https://www.linkedin.com/in/utkarsh-patwa-7b6b84381/`,
          `  • LeetCode: https://leetcode.com/u/Utkarsh_Patwa2025/`
        );
        break;

      case 'sudo':
        responses.push(
          "[SECURITY ALERT] Sudo override granted to Utkarsh Patwa. Running with root developer clearance."
        );
        break;

      case 'matrix':
      case 'red':
        responses.push(
          "[OVERDRIVE] Crimson matrix protocol initialized. System operating at optimal resonance."
        );
        break;

      case 'clear':
        setTerminalLogs(INITIAL_LOGS);
        setTerminalInput('');
        return;

      default:
        responses.push(
          `Unknown directive: '${cmd}'. Type 'help' for command manual.`
        );
        break;
    }

    setTerminalLogs((prev) => [...prev, ...responses]);
    setTerminalInput('');

    setTimeout(() => {
      terminalBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <section id="command-center" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="STRATEGY ROOM"
        number="09"
        title="THE COMMAND CENTER"
        subtitle="Living tactical command room uniting academic records, active missions, system telemetry, neural heartbeat, and interactive CLI."
      />

      {/* 5 Dynamic Status Panels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        
        {/* PANEL 1: CURRENT MISSION */}
        <CardTilt className="p-6 rounded-xl bg-[#09070c]/90 border border-red-500/50 shadow-[0_0_25px_rgba(229,9,20,0.25)] flex flex-col justify-between hud-border">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-red-950 pb-3">
              <span className="font-mono text-xs text-red-400 font-bold flex items-center gap-2">
                <Target className="w-4 h-4 text-red-500 animate-pulse" />
                CURRENT MISSION
              </span>
              <span className="px-2 py-0.5 rounded bg-red-950 text-[10px] font-mono font-bold text-red-400 border border-red-500/40 uppercase">
                STATUS: ACTIVE
              </span>
            </div>

            <h4 className="font-cinzel text-lg font-bold text-white mb-1">
              "Become a stronger CSE-AI/ML developer."
            </h4>
            <p className="font-mono text-xs text-red-400/90 mb-4">
              CURRENT LEVEL: YEAR 2
            </p>

            <div className="space-y-2 text-xs font-mono">
              <span className="block text-slate-400 uppercase tracking-wider text-[10px]">
                FOCUS PILLARS:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['C++', 'DSA', 'React', 'Node.js', 'AI/ML', 'Full Stack'].map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded bg-black/60 border border-red-950 text-slate-200 text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Execution Protocol: Continuous Sprint</span>
          </div>
        </CardTilt>

        {/* PANEL 2: ACADEMIC STATUS */}
        <CardTilt className="p-6 rounded-xl bg-[#09070c]/90 border border-red-950/80 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-red-950 pb-3">
              <span className="font-mono text-xs text-red-400 font-bold flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-red-500" />
                ACADEMIC STATUS
              </span>
              <span className="text-[10px] font-mono text-slate-400">AKTU & MIRAI</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 font-mono">
              <div className="p-2.5 rounded bg-black/50 border border-red-950">
                <span className="block text-[10px] text-slate-400">MIRAI (SEM 2)</span>
                <span className="text-xl font-bold text-emerald-400">8.0 SGPA</span>
              </div>
              <div className="p-2.5 rounded bg-black/50 border border-red-950">
                <span className="block text-[10px] text-slate-400">AKTU (SEM 1)</span>
                <span className="text-xl font-bold text-white">7.5 SGPA</span>
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Class 10th / 12th:</span>
                <span className="text-white font-semibold">87.4% / 89.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">JEE Main:</span>
                <span className="text-red-400 font-bold">90% Percentile</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">JEE Advanced:</span>
                <span className="text-amber-400">Attempted</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            Current Stage: 2nd Year B.Tech CSE (AI/ML)
          </div>
        </CardTilt>

        {/* PANEL 3: CODING & PROJECT STATUS */}
        <CardTilt className="p-6 rounded-xl bg-[#09070c]/90 border border-red-950/80 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-red-950 pb-3">
              <span className="font-mono text-xs text-red-400 font-bold flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-red-500" />
                SYSTEM & REPO STATUS
              </span>
              <span className="text-[10px] font-mono text-emerald-400">ONLINE</span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-2 rounded bg-black/50 border border-red-950 flex justify-between items-center">
                <span className="text-slate-400">Arena Battlefields:</span>
                <span className="text-white font-bold">4 Active Arenas</span>
              </div>
              <div className="p-2 rounded bg-black/50 border border-red-950 flex justify-between items-center">
                <span className="text-slate-400">Production Forges:</span>
                <span className="text-white font-bold">{projectsData.length} Architectures</span>
              </div>
              <div className="p-2 rounded bg-black/50 border border-red-950 flex justify-between items-center">
                <span className="text-slate-400">Core CS Language:</span>
                <span className="text-red-400 font-bold">C++20 / STL</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            Sync Pipeline: GitHub • LeetCode • Codeforces • CodeChef
          </div>
        </CardTilt>

      </div>

      {/* Grid of Tactical Modules: Radar, ECG & Interactive Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
        
        {/* Left Column: Live Strategy Radar & Heartbeat Monitor (5 cols) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          
          {/* Tactical Radar HUD */}
          <div className="p-6 rounded-xl bg-[#09070c]/90 border border-red-950 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-red-400 font-bold flex items-center gap-2">
                <Radio className="w-4 h-4 text-red-500 animate-pulse" />
                TACTICAL SECTOR RADAR
              </span>
              <span className="font-mono text-[10px] text-emerald-400">SCAN: 360° ACTIVE</span>
            </div>

            {/* Radar Circle Container */}
            <div className="relative w-48 h-48 mx-auto my-2 rounded-full border border-red-900/60 flex items-center justify-center bg-black/40">
              <div className="w-36 h-36 rounded-full border border-red-950/80" />
              <div className="w-24 h-24 rounded-full border border-red-950/60" />
              <div className="w-12 h-12 rounded-full border border-red-500/40" />

              {/* Crosshairs */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-[1px] bg-red-950/60" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-full w-[1px] bg-red-950/60" />
              </div>

              {/* Radar Sweep Line */}
              <div className="absolute inset-0 origin-center animate-radar">
                <div className="w-1/2 h-[2px] bg-gradient-to-r from-transparent to-red-500 shadow-[0_0_8px_#ff1e27]" />
              </div>

              {/* Center Target Point */}
              <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff] z-10" />

              {/* Detected Skill Blips */}
              <div className="absolute top-10 left-12 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <div className="absolute bottom-12 right-14 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] font-mono text-slate-400">
              <div className="p-2 rounded bg-black/50 border border-slate-800">
                <span className="block text-red-400 font-bold">LATENCY</span>
                <span>12ms // STABLE</span>
              </div>
              <div className="p-2 rounded bg-black/50 border border-slate-800">
                <span className="block text-red-400 font-bold">CORE LOAD</span>
                <span>{systemLoad}% ALLOCATED</span>
              </div>
            </div>
          </div>

          {/* ECG Heartbeat Monitor */}
          <div className="p-5 rounded-xl bg-[#09070c]/90 border border-red-950 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-red-400 font-bold flex items-center gap-2">
                <Activity className="w-4 h-4 text-red-500 animate-pulse" />
                NEURAL HEARTBEAT ECG
              </span>
              <span className="font-mono text-[10px] text-red-400 font-bold">78 BPM // NOMINAL</span>
            </div>

            {/* SVG ECG Waveform */}
            <div className="relative h-14 w-full bg-black/60 rounded border border-red-950/60 overflow-hidden flex items-center">
              <svg className="w-full h-full" viewBox="0 0 400 60" preserveAspectRatio="none">
                <path
                  d="M0,30 L60,30 L75,10 L90,50 L105,25 L120,30 L200,30 L215,10 L230,50 L245,25 L260,30 L340,30 L355,10 L370,50 L385,25 L400,30"
                  fill="none"
                  stroke="#ff1e27"
                  strokeWidth="2"
                  className="animate-pulse"
                />
              </svg>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Developer Terminal Simulator (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-xl bg-[#070509] border border-red-950/80 shadow-2xl flex flex-col justify-between scanline font-mono">
          <div>
            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-red-950/80">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600/80" />
                </div>
                <span className="text-xs text-slate-400 ml-2">utkarsh@dev-command: ~</span>
              </div>

              <span className="text-[10px] text-red-500 tracking-wider">BASH INTERACTIVE</span>
            </div>

            {/* Terminal Output Log Area */}
            <div className="h-64 sm:h-72 overflow-y-auto space-y-1 text-xs text-slate-300 pr-2">
              {terminalLogs.map((log, idx) => (
                <p
                  key={idx}
                  className={
                    log.startsWith('>')
                      ? 'text-red-400 font-bold'
                      : log.startsWith('[')
                      ? 'text-amber-400'
                      : log.startsWith('AVAILABLE') || log.startsWith('ARSENAL') || log.startsWith('AUTHENTICATED') || log.startsWith('CURRENT MISSION')
                      ? 'text-white font-bold underline'
                      : 'text-slate-300 font-light'
                  }
                >
                  {log}
                </p>
              ))}
              <div ref={terminalBottomRef} />
            </div>
          </div>

          {/* Terminal Input Form */}
          <form
            onSubmit={handleCommandSubmit}
            className="mt-4 pt-3 border-t border-red-950/80 flex items-center gap-2"
          >
            <span className="text-red-500 font-bold text-xs">&gt;</span>
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder="type 'help', 'mission', 'skills', 'stats'..."
              className="w-full bg-transparent text-xs text-white placeholder-slate-600 focus:outline-none font-mono"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded bg-red-950/60 border border-red-500/40 text-[10px] text-red-300 hover:bg-red-600 hover:text-white transition-colors"
            >
              EXECUTE
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
