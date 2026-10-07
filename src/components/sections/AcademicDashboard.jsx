import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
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
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { academicData } from '../../data/academicData';

// Custom dark fantasy tooltip for charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 rounded bg-[#0b080f] border border-red-500/60 shadow-[0_0_15px_rgba(229,9,20,0.5)] font-mono text-xs">
        <p className="text-white font-bold mb-1 border-b border-red-950 pb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center gap-2 my-0.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color || entry.fill }}
            />
            <span className="text-slate-300">{entry.name}:</span>
            <span className="text-white font-bold">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AcademicDashboard({ soundEffects }) {
  return (
    <section id="academics" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="ACADEMIC METRICS"
        number="04"
        title="THE CHRONICLES WAR ROOM"
        subtitle="Transparent academic analytics across national competitive exams and university performance tracks."
      />

      {/* Top Academic Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        
        {/* Class 10th Card */}
        <CardTilt className="p-5 rounded-xl bg-[#0a070e]/85 border border-red-950/70 shadow-lg">
          <div className="flex items-center justify-between text-xs font-mono text-red-400 mb-2">
            <span>SECONDARY (10TH)</span>
            <Award className="w-4 h-4 text-red-500" />
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-3xl font-black text-white">87.4</span>
            <span className="text-red-400 font-mono text-sm">% Aggregate</span>
          </div>
          <p className="text-xs text-slate-400 font-light">
            Distinction in Science & Mathematics foundational boards.
          </p>
          <div className="mt-3 h-1 bg-slate-900 rounded-full overflow-hidden">
            <div className="h-full bg-red-700 w-[87.4%]" />
          </div>
        </CardTilt>

        {/* Class 12th Card */}
        <CardTilt className="p-5 rounded-xl bg-[#0a070e]/85 border border-red-950/70 shadow-lg">
          <div className="flex items-center justify-between text-xs font-mono text-red-400 mb-2">
            <span>SR. SECONDARY (12TH)</span>
            <Award className="w-4 h-4 text-red-500" />
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-3xl font-black text-white">89.2</span>
            <span className="text-red-400 font-mono text-sm">% Aggregate</span>
          </div>
          <p className="text-xs text-slate-400 font-light">
            Physics, Chemistry & Mathematics honors stream.
          </p>
          <div className="mt-3 h-1 bg-slate-900 rounded-full overflow-hidden">
            <div className="h-full bg-red-600 w-[89.2%]" />
          </div>
        </CardTilt>

        {/* JEE Main Card */}
        <CardTilt className="p-5 rounded-xl bg-[#0a070e]/85 border border-red-950/70 shadow-lg">
          <div className="flex items-center justify-between text-xs font-mono text-red-400 mb-2">
            <span>JEE MAIN</span>
            <TrendingUp className="w-4 h-4 text-red-500" />
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-3xl font-black text-white">90.0</span>
            <span className="text-red-400 font-mono text-sm">Percentile</span>
          </div>
          <p className="text-xs text-slate-400 font-light">
            90th percentile national benchmark in engineering entrance.
          </p>
          <div className="mt-3 h-1 bg-slate-900 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 w-[90%]" />
          </div>
        </CardTilt>

        {/* Mirai Peak Sem 2 Card */}
        <CardTilt className="p-5 rounded-xl bg-[#0a070e]/85 border border-red-500/40 shadow-[0_0_20px_rgba(229,9,20,0.25)]">
          <div className="flex items-center justify-between text-xs font-mono text-red-400 mb-2">
            <span>MIRAI PEAK (SEM 2)</span>
            <Sparkles className="w-4 h-4 text-red-400 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-3xl font-black text-white">8.0</span>
            <span className="text-emerald-400 font-mono text-sm font-bold">SGPA ▲</span>
          </div>
          <p className="text-xs text-slate-400 font-light">
            Ascended from 6.2 to 8.0 SGPA in specialized computer science.
          </p>
          <div className="mt-3 h-1 bg-slate-900 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-red-600 to-emerald-500 w-[80%]" />
          </div>
        </CardTilt>

      </div>

      {/* Main Charts War Room Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* University Track Progression Area Chart (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#0a070e]/90 border border-slate-800/80 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="font-cinzel text-lg font-bold text-white flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-red-500" />
                  SGPA PROGRESSION TRAJECTORY
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  AKTU vs Mirai Track (Semester 1 & 2 Comparison)
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-red-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                  AKTU
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Mirai Track
                </span>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={academicData.semesterProgression}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="aktuGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#e50914" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#e50914" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="miraiGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#221217" />
                  <XAxis
                    dataKey="semester"
                    tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                  />
                  <YAxis
                    domain={[5, 10]}
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="aktuSGPA"
                    name="AKTU SGPA"
                    stroke="#e50914"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#aktuGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="miraiSGPA"
                    name="Mirai Track SGPA"
                    stroke="#10b981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#miraiGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs font-mono text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
            <span>Sem 1: AKTU 7.5 | Mirai 6.2</span>
            <span className="text-emerald-400 font-bold">Sem 2: AKTU 6.9 | Mirai 8.0 (+1.8 Jump)</span>
          </div>
        </div>

        {/* Academic Comparison Bar Chart & Benchmarks (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-[#0a070e]/90 border border-slate-800/80 shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="font-cinzel text-lg font-bold text-white flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-red-500" />
              NATIONAL & BOARD BENCHMARKS
            </h3>
            <p className="text-xs font-mono text-slate-400 mb-6">
              Class 10th (87.4%), 12th (89.2%) & JEE Main (90%)
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={academicData.academicScoresComparison}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#221217" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="percentage"
                    name="Score (%)"
                    radius={[6, 6, 0, 0]}
                    fill="#e50914"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 space-y-2 text-xs font-mono">
            <div className="flex justify-between items-center text-slate-300">
              <span>JEE Advanced:</span>
              <span className="text-amber-400 font-semibold">Attempted // Crucible Experience</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Current Academic Status:</span>
              <span className="text-white font-bold">2nd Year B.Tech CSE (AI/ML)</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
