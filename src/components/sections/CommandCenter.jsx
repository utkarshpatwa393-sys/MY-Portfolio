import React, { useState, useRef, useEffect } from 'react';
import {
  Terminal,
  Cpu,
  Target,
  GraduationCap,
  FolderGit2,
  CheckCircle2,
  CornerDownLeft,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { profileData } from '../../data/profile';
import { skillsList } from '../../data/skills';
import { projectsData } from '../../data/projects';

const INITIAL_LOGS = [
  "UTKARSH PATWA // DEVELOPER CONSOLE v2.0",
  "Type 'help' to view available commands, or 'skills' / 'projects' to inspect stack.",
];

export default function CommandCenter({ soundEffects }) {
  const [terminalLogs, setTerminalLogs] = useState(INITIAL_LOGS);
  const [terminalInput, setTerminalInput] = useState('');
  const terminalBottomRef = useRef(null);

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
          "AVAILABLE COMMANDS:",
          "  whoami      - Display developer summary and education",
          "  skills      - List core programming languages and frameworks",
          "  projects    - List active projects and implementations",
          "  education   - Display degree, undergrad status & competitive benchmarks",
          "  contact     - Display direct email and social handles",
          "  clear       - Clear the terminal screen"
        );
        break;

      case 'whoami':
        responses.push(
          `NAME: ${profileData.name}`,
          `PROGRAM: B.Tech CSE (AI/ML) Undergrad`,
          `INSTITUTION: ${profileData.college} (AKTU)`,
          `LOCATION: ${profileData.location}`,
          `FOCUS: C++, Data Structures & Algorithms, React, Node.js, AI/ML`
        );
        break;

      case 'skills':
        responses.push(
          "CORE TECHNICAL STACK:",
          ...skillsList.slice(0, 8).map((s) => `  • ${s.name} [${s.level}] - ${s.category}`)
        );
        break;

      case 'projects':
        responses.push(
          "FEATURED REPOSITORIES:",
          ...projectsData.map((p) => `  • ${p.title} (${p.category}) - ${p.status}`)
        );
        break;

      case 'academics':
      case 'education':
        responses.push(
          "EDUCATION & BENCHMARKS:",
          "  • Degree: B.Tech CSE (AI/ML) Undergrad",
          `  • Institution: ${profileData.college} & AKTU (2023 - 2027)`,
          "  • Production Systems: 5+ Deployed Apps (RAAHI, E-Commerce, RAG Engine)",
          "  • Open Source: 18 Merged PRs in Meta, Apple, Microsoft, Adobe, AWS, NVIDIA, Google",
          "  • Focus: Machine Learning, Distributed Systems & Modern Web Architecture"
        );
        break;

      case 'contact':
        responses.push(
          "COMMUNICATION CHANNELS:",
          "  • Email: utkarshpatwa393@gmail.com",
          "  • GitHub: https://github.com/utkarshpatwa393-sys",
          "  • LeetCode: https://leetcode.com/u/Utkarsh_Patwa2025/"
        );
        break;

      case 'clear':
        setTerminalLogs([]);
        setTerminalInput('');
        return;

      default:
        responses.push(`Command not recognized: '${cmd}'. Type 'help' for options.`);
        break;
    }

    setTerminalLogs((prev) => [...prev, ...responses]);
    setTerminalInput('');

    setTimeout(() => {
      terminalBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <section id="command-center" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="INTERACTIVE CONSOLE"
        number="08"
        title="Developer Console & Overview"
        subtitle="Quick status snapshot and an interactive terminal to inspect background, metrics, and repositories."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
        
        {/* Left Side: 3 Status Snapshot Bento Cards (5 Cols) */}
        <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
          
          {/* Card 1: Current Focus */}
          <CardTilt className="p-6 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
              <span className="font-mono text-xs text-[#06B6D4] font-bold flex items-center gap-2">
                <Target className="w-4 h-4 text-[#7C3AED]" />
                CURRENT OBJECTIVES
              </span>
              <span className="text-[10px] font-mono text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40">
                ACTIVE
              </span>
            </div>
            <h4 className="font-space text-lg font-bold text-white">
              DSA Mastery & Full-Stack Systems
            </h4>
            <p className="text-xs text-[#A1A1AA] leading-relaxed font-light">
              Deepening competitive programming in C++ (targeting 300+ problems), building scalable Node.js/React applications, and studying applied machine learning.
            </p>
          </CardTilt>

          {/* Card 2: Academic Snapshot */}
          <CardTilt className="p-6 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
              <span className="font-mono text-xs text-[#06B6D4] font-bold flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#7C3AED]" />
                EDUCATION STATUS
              </span>
              <span className="text-[10px] font-mono text-[#8B5CF6]">UNDERGRAD</span>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#27272A]">
                <span className="text-[10px] text-[#A1A1AA] block">SPECIALIZATION</span>
                <span className="text-sm font-bold text-[#06B6D4]">CSE (AI/ML)</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#27272A]">
                <span className="text-[10px] text-[#A1A1AA] block">DSA PROBLEMS</span>
                <span className="text-xl font-bold text-white">250+</span>
              </div>
            </div>
          </CardTilt>

          {/* Card 3: Project & Platform Status */}
          <CardTilt className="p-6 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
              <span className="font-mono text-xs text-[#06B6D4] font-bold flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-[#7C3AED]" />
                REPOSITORY STATUS
              </span>
              <span className="text-[10px] font-mono text-emerald-400">SYNCED</span>
            </div>
            <div className="space-y-2 font-mono text-xs text-zinc-300">
              <div className="flex justify-between">
                <span className="text-[#A1A1AA]">Active Arenas:</span>
                <span className="text-white font-bold">4 Platforms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1AA]">Key Language:</span>
                <span className="text-[#8B5CF6] font-bold">C++20 & JavaScript</span>
              </div>
            </div>
          </CardTilt>

        </div>

        {/* Right Side: Interactive CLI / Terminal Emulator (7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0A0A0A] border border-[#27272A] shadow-2xl flex flex-col justify-between overflow-hidden min-h-[420px]">
          
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#111111] border-b border-[#27272A] font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
              <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
              <span className="w-3 h-3 rounded-full bg-[#10B981]" />
              <span className="ml-3 text-zinc-400 font-semibold">utkarsh-cli ~ terminal</span>
            </div>
            <span className="text-[11px] text-[#06B6D4]">interactive</span>
          </div>

          {/* Terminal Logs Output */}
          <div className="p-5 font-mono text-xs sm:text-sm text-zinc-300 space-y-2 overflow-y-auto max-h-[340px] flex-grow">
            {terminalLogs.map((log, idx) => (
              <div
                key={idx}
                className={
                  log.startsWith('>')
                    ? 'text-[#06B6D4] font-semibold'
                    : log.startsWith('AVAILABLE') || log.startsWith('CORE') || log.startsWith('ACADEMIC')
                    ? 'text-[#8B5CF6] font-bold pt-1'
                    : 'text-zinc-300 whitespace-pre-wrap'
                }
              >
                {log}
              </div>
            ))}
            <div ref={terminalBottomRef} />
          </div>

          {/* Terminal Input Box */}
          <form
            onSubmit={handleCommandSubmit}
            className="flex items-center gap-2 p-3 bg-[#111111] border-t border-[#27272A]"
          >
            <span className="font-mono text-xs text-[#8B5CF6] font-bold pl-2">
              utkarsh@portfolio:~$
            </span>
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder="Type 'help' and press Enter..."
              className="flex-grow bg-transparent font-mono text-xs sm:text-sm text-white focus:outline-none placeholder:text-zinc-600"
            />
            <button
              type="submit"
              className="p-2 rounded-lg bg-[#0A0A0A] hover:bg-[#7C3AED] text-zinc-400 hover:text-white transition-colors"
              title="Execute"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
