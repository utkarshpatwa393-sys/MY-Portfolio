import React from 'react';
import { motion } from 'framer-motion';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import {
  User,
  Shield,
  Zap,
  Target,
  GraduationCap,
  MapPin,
  Cpu,
  BrainCircuit,
  Compass,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { profileData } from '../../data/profile';

export default function AboutProfile({ soundEffects }) {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="PLAYER PROFILE"
        number="02"
        title="ARCHITECT OVERVIEW"
        subtitle="Deconstructing my technical identity, core philosophies, and computational trajectory."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: RPG Player Profile HUD Card (5 cols) */}
        <div className="lg:col-span-5">
          <CardTilt className="p-6 sm:p-8 rounded-xl bg-[#0a070d]/90 border border-red-900/40 shadow-[0_0_30px_rgba(229,9,20,0.2)] hud-border">
            
            {/* HUD Status Header */}
            <div className="flex items-center justify-between border-b border-red-950/80 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-mono text-xs text-emerald-400 tracking-wider">
                  STATUS // ACTIVE
                </span>
              </div>
              <span className="font-mono text-xs text-red-500 font-bold tracking-widest">
                ID: UP-2026-DEV
              </span>
            </div>

            {/* Compact Profile Avatar Frame */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
              <div className="relative group/dp flex-shrink-0">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-black/80 border-2 border-red-500/70 shadow-[0_0_20px_rgba(229,9,20,0.5)] group-hover/dp:shadow-[0_0_30px_rgba(255,30,39,0.8)] transition-all duration-300">
                  {profileData.photo ? (
                    <img
                      src={profileData.photo}
                      alt={profileData.name}
                      className="w-full h-full object-cover object-top filter brightness-95 contrast-105 group-hover/dp:scale-105 group-hover/dp:brightness-110 transition-all duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-red-950 to-black">
                      <span className="font-cinzel text-2xl font-black text-white glow-text-red">UP</span>
                    </div>
                  )}
                  {/* Subtle red vignette at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
                {/* Level badge */}
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-gradient-to-r from-red-700 to-red-600 border border-red-400 text-[9px] font-mono text-white font-bold uppercase tracking-wider shadow-md">
                  LVL 02
                </div>
              </div>

              <div className="text-center sm:text-left">
                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white tracking-wide">
                  {profileData.name}
                </h3>
                <p className="font-mono text-xs text-red-400 font-semibold tracking-wider uppercase mt-0.5">
                  {profileData.role}
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-400 mt-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>{profileData.location}</span>
                </div>
              </div>
            </div>

            {/* RPG Spec Sheet Matrix */}
            <div className="space-y-3 font-mono text-xs border-y border-red-950/60 py-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">INSTITUTION</span>
                <span className="text-slate-200 font-semibold text-right">{profileData.college}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">UNIVERSITY</span>
                <span className="text-slate-200 font-semibold">AKTU</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">CLASS / YEAR</span>
                <span className="text-red-400 font-bold">2nd Year (B.Tech AI/ML)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">CURRENT MISSION</span>
                <span className="text-white bg-red-950/60 px-2 py-0.5 rounded border border-red-900/60 text-[10px] tracking-wider">
                  {profileData.mission}
                </span>
              </div>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded bg-black/60 border border-slate-800">
                <span className="block text-red-400 font-bold">DISCIPLINE</span>
                <span className="text-slate-300">C++ / Algorithms</span>
              </div>
              <div className="p-2.5 rounded bg-black/60 border border-slate-800">
                <span className="block text-red-400 font-bold">CREATIVITY</span>
                <span className="text-slate-300">Full-Stack Web</span>
              </div>
            </div>
          </CardTilt>
        </div>

        {/* Right Column: Narrative Biography & Radar Attributes (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Biography Card */}
          <div className="p-6 sm:p-8 rounded-xl bg-[#0a070d]/80 border border-slate-800/80 hover:border-red-900/50 transition-colors">
            <h3 className="font-cinzel text-xl font-bold text-white tracking-wide mb-4 flex items-center gap-2">
              <Compass className="w-5 h-5 text-red-500" />
              THE DEVELOPER COGNITION
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4 font-light">
              {profileData.bio.lead}
            </p>

            {profileData.bio.paragraphs.map((p, idx) => (
              <p key={idx} className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-3 font-light">
                {p}
              </p>
            ))}

            {/* Key Focus Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 pt-6 border-t border-slate-800/80">
              {profileData.bio.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded bg-red-950/20 border border-red-950/50 flex items-start gap-2 text-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  <div>
                    <span className="block font-mono text-red-400 font-semibold uppercase">{item.label}</span>
                    <span className="text-slate-300 text-[11px]">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Radar Chart Card */}
          <div className="p-6 rounded-xl bg-[#0a070d]/80 border border-slate-800/80">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-mono text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-red-500" />
                TACTICAL ATTRIBUTE MATRIX
              </h4>
              <span className="font-mono text-[10px] text-red-400">CALIBRATED ASSESSMENT</span>
            </div>

            <div className="h-64 sm:h-72 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={profileData.playerAttributes}>
                  <PolarGrid stroke="#331015" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <Radar
                    name="Skill Matrix"
                    dataKey="A"
                    stroke="#ff1e27"
                    fill="#e50914"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
