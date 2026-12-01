import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  ExternalLink,
  Code2,
  Terminal,
  Cpu,
  GraduationCap,
  FileDown,
} from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import HeroScene from '../3d/HeroScene';

const ROLES_TO_CYCLE = [
  'C++ & Algorithmic Problem Solving',
  'Modern Full-Stack Web Development',
  'Applied Machine Learning & AI',
  'Clean Software Architecture',
];

const CODE_TABS = [
  {
    id: 'ts',
    name: 'developer.ts',
    lang: 'TypeScript',
    lines: [
      { text: 'const developer = {', color: 'text-purple-400' },
      { text: '  name: "Utkarsh Patwa",', color: 'text-zinc-200' },
      { text: '  status: "B.Tech CSE (AI/ML) · Year 2",', color: 'text-cyan-300' },
      { text: '  institution: "Mirai School of Technology & AKTU",', color: 'text-emerald-400' },
      { text: '  coreStack: ["C++20", "React", "Node.js", "Python"],', color: 'text-purple-300' },
      { text: '  problemSolving: "250+ DSA Problems Solved",', color: 'text-amber-300' },
      { text: '  openFor: "Summer 2025 / 2026 Internships",', color: 'text-cyan-400' },
      { text: '};', color: 'text-purple-400' },
    ],
  },
  {
    id: 'cpp',
    name: 'algorithms.cpp',
    lang: 'C++',
    lines: [
      { text: '#include <bits/stdc++.h>', color: 'text-purple-400' },
      { text: 'using namespace std;', color: 'text-purple-400' },
      { text: '', color: '' },
      { text: '// Core Focus: Performance, Graph Theory, DP', color: 'text-zinc-500' },
      { text: 'void solve() {', color: 'text-cyan-300' },
      { text: '  auto system = init_clean_architecture();', color: 'text-zinc-200' },
      { text: '  optimize_runtime(time_complexity::O_N);', color: 'text-emerald-400' },
      { text: '}', color: 'text-cyan-300' },
    ],
  },
  {
    id: 'py',
    name: 'pipeline.py',
    lang: 'Python',
    lines: [
      { text: 'import torch', color: 'text-purple-400' },
      { text: 'from sklearn.metrics import accuracy_score', color: 'text-purple-400' },
      { text: '', color: '' },
      { text: 'class ModelPipeline:', color: 'text-cyan-300' },
      { text: '    def __init__(self, dataset):', color: 'text-zinc-200' },
      { text: '        self.weights = torch.load("checkpoint.pt")', color: 'text-emerald-400' },
      { text: '        self.accuracy = 0.942', color: 'text-amber-300' },
    ],
  },
];

const STATS_RIBBON = [
  { value: '18', label: 'Big Tech Merged PRs', sub: 'Meta, Apple, Microsoft, Adobe, NVIDIA' },
  { value: '250+', label: 'DSA Problems Solved', sub: 'LeetCode & Competitive Platforms' },
  { value: '5+', label: 'Production Platforms', sub: 'Full-Stack & Intelligent Systems' },
  { value: 'Undergrad', label: 'B.Tech CSE (AI/ML)', sub: 'Mirai School of Technology' },
];

export default function Hero({ soundEffects }) {
  const [roleText, setRoleText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState('ts');

  // Smooth typing effect
  useEffect(() => {
    const current = ROLES_TO_CYCLE[roleIdx];
    let timer;

    if (!isDeleting) {
      if (roleText.length < current.length) {
        timer = setTimeout(() => {
          setRoleText(current.slice(0, roleText.length + 1));
        }, 65);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2400);
      }
    } else {
      if (roleText.length > 0) {
        timer = setTimeout(() => {
          setRoleText(current.slice(0, roleText.length - 1));
        }, 30);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
          setRoleIdx((prev) => (prev + 1) % ROLES_TO_CYCLE.length);
        }, 350);
      }
    }

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIdx]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Background Soft Lighting Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-[#7C3AED]/15 via-[#06B6D4]/10 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* 3D Cybernetic Core & Quantum Orbital Centerpiece */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5 flex items-center justify-center opacity-85">
        <HeroScene className="w-full h-full max-w-[1100px] max-h-[850px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Headline, Bio & CTAs (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-7 text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#27272A] text-xs font-mono text-slate-300 shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[#06B6D4]">B.Tech CSE (AI/ML) Undergrad</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#7C3AED]" /> Delhi, India
            </span>
          </div>

          {/* Large Punchy Headline */}
          <div className="space-y-3">
            <h1 className="font-space text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-white tracking-tight leading-[1.12]">
              Building Scalable Systems & Modern Web Applications.
            </h1>

            {/* Dynamic Typewriter Role */}
            <div className="min-h-[32px] flex items-center font-mono text-base sm:text-lg md:text-xl text-[#8B5CF6] font-semibold">
              <span className="text-[#06B6D4] mr-2.5">&gt;</span>
              <span>{roleText}</span>
              <span className="w-2 h-5 ml-1 bg-[#06B6D4] animate-pulse inline-block" />
            </div>
          </div>

          {/* Subtitle Bio */}
          <p className="font-sans text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-2xl font-light">
            I am <strong className="text-white font-medium">Utkarsh Patwa</strong>, a Computer Science student at{' '}
            <span className="text-zinc-200">Mirai School of Technology & AKTU</span>. I combine rigorous algorithmic problem-solving in C++ with modern full-stack web engineering in React and Node.js to craft high-performance digital experiences.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              onClick={() => scrollTo('projects')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#8B5CF6] hover:to-[#7C3AED] text-white font-space font-semibold text-sm tracking-wide transition-all duration-200 shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="px-6 py-3 rounded-xl bg-[#111111] hover:bg-[#161616] border border-[#27272A] hover:border-[#7C3AED]/70 text-slate-200 hover:text-white font-space font-medium text-sm transition-all duration-200 shadow-md"
            >
              Get In Touch
            </button>

            <a
              href="/Utkarsh_Patwa_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Utkarsh_Patwa_Resume.pdf"
              className="px-5 py-3 rounded-xl bg-[#111116] hover:bg-[#181822] border border-[#27272A] hover:border-[#00F5A0]/80 text-[#00F5A0] hover:text-white font-space font-medium text-sm transition-all duration-200 shadow-md flex items-center gap-2 group"
              title="Download Utkarsh Patwa's Official Resume"
            >
              <FileDown className="w-4 h-4 text-[#00F5A0] group-hover:translate-y-0.5 transition-transform" />
              <span>Resume</span>
            </a>

            <a
              href="https://github.com/utkarshpatwa393-sys"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#111111] hover:bg-[#161616] border border-[#27272A] hover:border-[#8B5CF6] text-zinc-400 hover:text-white transition-all duration-200 shadow-md"
              aria-label="View Utkarsh's GitHub Profile"
              title="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Sleek Modern Code Showcase (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl bg-[#0F0F12] border border-[#27272A] shadow-2xl overflow-hidden">
            
            {/* Editor Window Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#09090B] border-b border-[#27272A] select-none">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#EF4444]/80" />
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]/80" />
                <span className="w-3 h-3 rounded-full bg-[#10B981]/80" />
              </div>

              {/* Code Tabs */}
              <div className="flex items-center gap-1 bg-[#16161A] p-0.5 rounded-lg border border-[#27272A]">
                {CODE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#27272A] text-white font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Body */}
            <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto min-h-[220px]">
              {CODE_TABS.find((t) => t.id === activeTab)?.lines.map((line, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <span className="text-zinc-600 select-none w-4 text-right flex-shrink-0 text-[11px]">
                    {idx + 1}
                  </span>
                  <span className={`${line.color} whitespace-pre`}>
                    {line.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Status Strip */}
            <div className="px-4 py-2.5 bg-[#09090B] border-t border-[#27272A] flex items-center justify-between font-mono text-[11px] text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-zinc-300">Ready to collaborate</span>
              </div>
              <span className="text-[#8B5CF6]">UTF-8 • zsh</span>
            </div>

          </div>
        </motion.div>

      </div>

      {/* At-a-glance Metrics Ribbon */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 pt-8 border-t border-[#27272A]/80"
      >
        {STATS_RIBBON.map((stat, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-[#111111]/70 border border-[#27272A] hover:border-[#7C3AED]/40 transition-colors shadow-sm"
          >
            <div className="font-space text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {stat.value}
            </div>
            <div className="font-mono text-xs text-[#06B6D4] font-medium mt-1">
              {stat.label}
            </div>
            <div className="text-[11px] text-[#A1A1AA] mt-0.5 font-light">
              {stat.sub}
            </div>
          </div>
        ))}
      </motion.div>

    </section>
  );
}
