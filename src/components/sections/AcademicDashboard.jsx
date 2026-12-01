import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Code2,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';

const ACADEMIC_CARDS = [
  {
    tag: 'DEGREE STATUS',
    score: 'Undergrad',
    desc: 'B.Tech in Computer Science & Engineering (AI/ML) at Mirai School of Technology & AKTU.',
    icon: GraduationCap,
    color: '#7C3AED',
    pct: 100,
  },
  {
    tag: 'PRODUCTION SYSTEMS',
    score: '5+ Shipped',
    desc: 'Full-stack architectures, real-time video buffers (RAAHI), and RAG neural query engines.',
    icon: TrendingUp,
    color: '#06B6D4',
    pct: 92.0,
  },
  {
    tag: 'BIG TECH OPEN SOURCE',
    score: '18 Merged',
    desc: 'Verified upstream contributions across Meta, Apple, Microsoft, Adobe, AWS, NVIDIA & Google.',
    icon: Award,
    color: '#10B981',
    pct: 100,
  },
  {
    tag: 'ALGORITHMIC RIGOR',
    score: '250+ Solved',
    desc: 'Data Structures & Algorithms problem solving across LeetCode, Codeforces & platforms.',
    icon: Sparkles,
    color: '#F59E0B',
    pct: 85.0,
  },
];

const DOMAIN_DATA = [
  { domain: 'DSA & C++', Theory: 92, Implementation: 96 },
  { domain: 'Full-Stack Web', Theory: 88, Implementation: 95 },
  { domain: 'AI / ML Core', Theory: 85, Implementation: 88 },
  { domain: 'System Design', Theory: 84, Implementation: 89 },
  { domain: 'Databases & SQL', Theory: 86, Implementation: 91 },
];

const CustomChartTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#27272A] shadow-xl font-mono text-xs">
        <p className="text-white font-bold mb-1.5 border-b border-[#27272A] pb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center justify-between gap-4 my-1">
            <span className="flex items-center gap-1.5" style={{ color: entry.color }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span>{entry.name}:</span>
            </span>
            <span className="text-white font-bold">{entry.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AcademicDashboard() {
  return (
    <section id="academics" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="CORE COMPETENCIES"
        number="03"
        title="Undergraduate Foundations & Technical Rigor"
        subtitle="Rigorous grounding in Computer Science, national competitive benchmarks, and production-grade engineering mastery."
      />

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {ACADEMIC_CARDS.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <CardTilt key={idx} className="p-5 rounded-2xl bg-[#111111] border border-[#27272A] shadow-lg hover:border-[#7C3AED]/40 transition-colors">
              <div className="flex items-center justify-between text-xs font-mono text-[#06B6D4] mb-3">
                <span className="font-semibold">{card.tag}</span>
                <IconComp className="w-4 h-4 text-[#8B5CF6]" />
              </div>
              <div className="font-space text-3xl font-bold text-white mb-1">
                {card.score}
              </div>
              <p className="text-xs text-[#A1A1AA] leading-relaxed font-light mb-4">
                {card.desc}
              </p>
              <div className="h-1.5 bg-[#0A0A0A] rounded-full overflow-hidden border border-[#27272A]">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${card.pct}%`,
                    backgroundColor: card.color,
                  }}
                />
              </div>
            </CardTilt>
          );
        })}
      </div>

      {/* University Progression Chart Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl">
        
        {/* Left Side: Commentary (5 Cols) */}
        <div className="lg:col-span-5 space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/15 text-[#8B5CF6] text-xs font-mono font-medium border border-[#7C3AED]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>Undergraduate Rigor</span>
          </div>

          <h3 className="font-space text-2xl font-bold text-white tracking-tight">
            Curriculum & Domain Mastery
          </h3>

          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light">
            Synthesizing theoretical computer science foundations with real-world engineering and upstream open source development:
          </p>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] flex items-center justify-between">
              <div>
                <span className="block text-white font-semibold">Foundational CS & C++</span>
                <span className="text-[11px] text-zinc-400">Data Structures, Algorithms & Memory Architecture</span>
              </div>
              <span className="text-xs font-bold text-[#06B6D4]">Core Focus</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] flex items-center justify-between">
              <div>
                <span className="block text-white font-semibold">AI & Modern Web Platforms</span>
                <span className="text-[11px] text-zinc-400">Distributed Microservices, React, Node.js & Machine Learning</span>
              </div>
              <span className="text-xs font-bold text-[#8B5CF6]">Active Stack</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono pt-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>Demonstrated mastery across theoretical benchmarks and shipping systems.</span>
          </div>
        </div>

        {/* Right Side: Recharts Bar Chart (7 Cols) */}
        <div className="lg:col-span-7 h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DOMAIN_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
              <XAxis dataKey="domain" stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <YAxis domain={[0, 100]} stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 12, fontFamily: 'JetBrains Mono' }} />
              <Tooltip content={<CustomChartTooltip />} />
              <Legend wrapperStyle={{ paddingTop: '15px', fontFamily: 'JetBrains Mono', fontSize: '12px' }} />
              <Bar dataKey="Theory" fill="#7C3AED" radius={[6, 6, 0, 0]} name="Foundational Theory (%)" />
              <Bar dataKey="Implementation" fill="#06B6D4" radius={[6, 6, 0, 0]} name="Practical Implementation (%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </section>
  );
}
