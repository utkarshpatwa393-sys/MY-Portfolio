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
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';

const ACADEMIC_CARDS = [
  {
    tag: 'SECONDARY (10TH)',
    score: '87.4%',
    desc: 'CBSE Board Examination distinction in Science & Mathematics.',
    icon: Award,
    color: '#7C3AED',
    pct: 87.4,
  },
  {
    tag: 'SR. SECONDARY (12TH)',
    score: '89.2%',
    desc: 'CBSE Higher Secondary in Physics, Chemistry & Mathematics stream.',
    icon: Award,
    color: '#8B5CF6',
    pct: 89.2,
  },
  {
    tag: 'JEE MAIN (2023)',
    score: '90.0%ile',
    desc: 'National Testing Agency engineering entrance qualification.',
    icon: TrendingUp,
    color: '#06B6D4',
    pct: 90.0,
  },
  {
    tag: 'B.TECH YEAR 1 & 2',
    score: '8.0 SGPA',
    desc: 'Mirai School of Technology Semester 2 (AKTU Semester 1: 7.5 SGPA).',
    icon: GraduationCap,
    color: '#10B981',
    pct: 80.0,
  },
];

const SEMESTER_DATA = [
  { semester: 'Semester 1', AKTU: 7.5, Mirai: 6.2 },
  { semester: 'Semester 2', AKTU: 6.9, Mirai: 8.0 },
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
            <span className="text-white font-bold">{entry.value} SGPA</span>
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
        tag="ACADEMIC METRICS"
        number="03"
        title="Academic Performance & Analytics"
        subtitle="Transparent academic analytics across national competitive exams and university degree progression."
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
            <span>Semester Growth Trajectory</span>
          </div>

          <h3 className="font-space text-2xl font-bold text-white tracking-tight">
            SGPA Progression Overview
          </h3>

          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light">
            Evaluating performance across foundational core coursework and modern project-based curricula:
          </p>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] flex items-center justify-between">
              <div>
                <span className="block text-white font-semibold">Mirai School of Technology</span>
                <span className="text-[11px] text-zinc-400">Semester 2 Capstone Track</span>
              </div>
              <span className="text-base font-bold text-[#06B6D4]">8.0 SGPA</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] flex items-center justify-between">
              <div>
                <span className="block text-white font-semibold">AKTU University</span>
                <span className="text-[11px] text-zinc-400">Semester 1 Foundational Sciences</span>
              </div>
              <span className="text-base font-bold text-[#8B5CF6]">7.5 SGPA</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono pt-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>Consistent upward trend in project & algorithmic modules.</span>
          </div>
        </div>

        {/* Right Side: Recharts Bar Chart (7 Cols) */}
        <div className="lg:col-span-7 h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SEMESTER_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
              <XAxis dataKey="semester" stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 12, fontFamily: 'JetBrains Mono' }} />
              <YAxis domain={[0, 10]} stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 12, fontFamily: 'JetBrains Mono' }} />
              <Tooltip content={<CustomChartTooltip />} />
              <Legend wrapperStyle={{ paddingTop: '15px', fontFamily: 'JetBrains Mono', fontSize: '12px' }} />
              <Bar dataKey="AKTU" fill="#7C3AED" radius={[6, 6, 0, 0]} name="AKTU SGPA" />
              <Bar dataKey="Mirai" fill="#06B6D4" radius={[6, 6, 0, 0]} name="Mirai SGPA" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </section>
  );
}
