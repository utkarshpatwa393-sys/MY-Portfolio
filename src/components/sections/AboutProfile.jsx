import React from 'react';
import {
  MapPin,
  Code2,
  Terminal,
  Cpu,
  GraduationCap,
  Sparkles,
  Layers,
  Brain,
  CheckCircle2,
  FileDown,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { profileData } from '../../data/profile';

const CORE_PILLARS = [
  {
    icon: Code2,
    title: 'Foundational Rigor',
    desc: 'Strong grounding in C++, Object-Oriented Programming, and algorithmic problem solving.',
    tag: 'Core CS',
  },
  {
    icon: Layers,
    title: 'Full-Stack Engineering',
    desc: 'Building responsive web systems with modern React, Node.js, Express, and MongoDB.',
    tag: 'Web Architecture',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Pursuing CSE specialization in AI/ML — exploring neural architectures and predictive modeling.',
    tag: 'Specialization',
  },
  {
    icon: Terminal,
    title: 'Continuous Craft',
    desc: '250+ DSA problems solved across LeetCode, Codeforces, and CodeChef with daily coding discipline.',
    tag: 'Problem Solving',
  },
];

export default function AboutProfile() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="ABOUT ME"
        number="01"
        title="Background & Engineering Focus"
        subtitle="Second-year Computer Science student bridging foundational theory, algorithms, and real-world software development."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Personal Profile & Academic Base (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl">
          <div>
            {/* Availability Indicator */}
            <div className="flex items-center justify-between border-b border-[#27272A] pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="font-mono text-xs text-emerald-400 font-medium tracking-wide">
                  Available for Internships
                </span>
              </div>
              <span className="font-mono text-xs text-[#06B6D4] font-medium">
                Delhi, India
              </span>
            </div>

            {/* Avatar & Title */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#0A0A0A] border-2 border-[#7C3AED]/70 shadow-[0_0_20px_rgba(124,58,237,0.3)] flex-shrink-0">
                {profileData.photo ? (
                  <img
                    src={profileData.photo}
                    alt={profileData.name}
                    className="w-full h-full object-cover object-top filter contrast-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#111111] text-white font-space font-bold text-xl">
                    UP
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-space text-2xl font-bold text-white tracking-tight">
                  {profileData.name}
                </h3>
                <p className="font-mono text-xs text-[#8B5CF6] font-semibold mt-0.5">
                  B.Tech CSE — AI/ML
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[#A1A1AA] mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                  <span>Delhi, India</span>
                </div>
              </div>
            </div>

            {/* University & Degree Details */}
            <div className="space-y-3 font-mono text-xs border-y border-[#27272A] py-5 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-[#A1A1AA]">COLLEGE</span>
                <span className="text-white font-medium text-right">{profileData.college}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#A1A1AA]">AFFILIATION</span>
                <span className="text-white font-medium">AKTU</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#A1A1AA]">DEGREE STATUS</span>
                <span className="text-[#8B5CF6] font-bold">Undergrad (2023 - 2027)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#A1A1AA]">SPECIALIZATION</span>
                <span className="text-[#06B6D4] font-semibold">Artificial Intelligence & ML</span>
              </div>
            </div>
          </div>

          {/* Direct Engineering Quote */}
          <div className="p-4 rounded-xl bg-[#0A0A0A] border border-[#27272A] font-mono text-xs text-zinc-300">
            <span className="text-[#7C3AED] font-bold block mb-1">PHILOSOPHY</span>
            <p className="italic text-zinc-400">
              "Building software with foundational clarity, algorithmic precision, and clean user-centered design."
            </p>
          </div>

          {/* Resume Download Action */}
          <div className="pt-4">
            <a
              href="/Utkarsh_Patwa_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Utkarsh_Patwa_Resume.pdf"
              className="w-full py-2.5 px-4 rounded-xl bg-[#14141C] hover:bg-[#1C1C28] border border-[#27272A] hover:border-[#00F5A0]/70 text-[#00F5A0] hover:text-white text-xs font-mono font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
              title="Download Utkarsh Patwa's Official Resume"
            >
              <FileDown className="w-4 h-4 text-[#00F5A0]" />
              <span>Download Official Resume (PDF)</span>
            </a>
          </div>
        </div>

        {/* Right Column: Bio Narrative & Core Pillars (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          {/* Narrative Bio */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl space-y-4">
            <h3 className="font-space text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
              Engineering Journey & Mindset
            </h3>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
              I am a second-year undergraduate specializing in Computer Science and Engineering with a focus on Artificial Intelligence and Machine Learning at Mirai School of Technology & AKTU.
            </p>

            <p className="text-[#A1A1AA] text-xs sm:text-sm leading-relaxed font-light">
              My engineering approach is driven by a deep curiosity for how systems operate under the hood. From understanding algorithmic time and space complexities in C++ to structuring full-stack web applications in React and Node.js, I enjoy taking on challenging problems and shipping clean, robust solutions.
            </p>

            <p className="text-[#A1A1AA] text-xs sm:text-sm leading-relaxed font-light">
              Currently, I am expanding my skills across competitive programming (solving 250+ problems), building production-ready projects, and studying machine learning concepts.
            </p>
          </div>

          {/* 4 Clean Engineering Pillars Bento */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CORE_PILLARS.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#111111] border border-[#27272A] hover:border-[#7C3AED]/50 transition-colors shadow-md space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#0A0A0A] border border-[#27272A] flex items-center justify-center text-[#8B5CF6]">
                      <IconComp className="w-4 h-4 text-[#06B6D4]" />
                    </div>
                    <span className="font-mono text-[10px] text-[#8B5CF6] font-semibold uppercase px-2 py-0.5 rounded bg-[#7C3AED]/10 border border-[#7C3AED]/25">
                      {pillar.tag}
                    </span>
                  </div>

                  <h4 className="font-space text-base font-bold text-white pt-1">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
