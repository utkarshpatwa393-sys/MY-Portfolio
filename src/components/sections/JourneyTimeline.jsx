import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Target,
  BookOpen,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const MILESTONES = [
  {
    year: '2024 - Present',
    level: 'Global Open Source Impact',
    title: 'Big Tech Open Source Architecture',
    institution: 'Meta • Apple • Adobe • AWS • NVIDIA • Microsoft • Google',
    metric: '18 Upstream Merged PRs',
    description: 'Authored and upstreamed mission-critical pull requests across world-class developer engines, TypeScript/AI schema validators, and build pipelines.',
    highlights: ['Meta (8 Merged PRs)', 'Apple (3 Merged PRs)', 'Microsoft TypeChat #535', 'Adobe #653, NVIDIA & AWS'],
    icon: Award,
  },
  {
    year: '2023 - Present',
    level: 'Intelligent Systems & Applications',
    title: 'Full-Stack & Autonomous AI Systems',
    institution: 'Independent Engineering & Live Platforms',
    metric: '5+ Production Platforms',
    description: 'Designed and deployed scalable architectures including 30 FPS video buffer pipelines (RAAHI), e-commerce engines, and RAG knowledge systems.',
    highlights: ['RAAHI Live Traffic System', 'RAG Neural Query Engine', 'NyayaSahayak Legal AI'],
    icon: BookOpen,
  },
  {
    year: '2023 - 2027',
    level: 'Undergraduate Engineering',
    title: 'B.Tech in Computer Science & Engineering (AI/ML)',
    institution: 'Mirai School of Technology & Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    metric: 'Undergrad (2023 - 2027)',
    description: 'Immersed in foundational computer science, object-oriented design in C++, advanced data structures, and machine learning architectures.',
    highlights: ['DSA in C++ (250+ Solved)', 'Distributed & Full-Stack Systems', 'Machine Learning Foundations'],
    icon: Cpu,
  },
  {
    year: '2023 - Present',
    level: 'Algorithmic Engineering',
    title: 'Competitive Programming & Core DSA',
    institution: 'LeetCode • Codeforces • CodeChef',
    metric: '250+ Algorithmic Solutions',
    description: 'Consistent problem solving across dynamic programming, graph theory, trees, and time-space complexity optimization in C++.',
    highlights: ['250+ Problems Solved', 'Optimized Space & Time Complexity', 'Contest Problem Solving'],
    icon: Target,
  },
];

export default function JourneyTimeline() {
  return (
    <section id="chronicles" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <SectionHeading
        tag="ENGINEERING JOURNEY"
        number="02"
        title="Milestones & Trajectory"
        subtitle="A chronological progression through competitive engineering benchmarks, intelligent systems, and upstream open-source milestones."
      />

      <div className="relative mt-14">
        {/* Sleek Gradient Vertical Line */}
        <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#7C3AED] via-[#06B6D4] to-[#7C3AED]/30" />

        <div className="space-y-12">
          {MILESTONES.map((milestone, idx) => {
            const IconComp = milestone.icon;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? 'sm:flex-row-reverse' : ''
                } gap-6 sm:gap-0`}
              >
                {/* Center Node Marker */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#050505] border-2 border-[#7C3AED] flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)] z-20">
                  <IconComp className="w-4 h-4 text-[#06B6D4]" />
                </div>

                {/* Milestone Card */}
                <div
                  className={`pl-12 sm:pl-0 sm:w-1/2 ${
                    isEven ? 'sm:pl-10' : 'sm:pr-10 sm:text-right'
                  }`}
                >
                  <div className="p-6 rounded-2xl bg-[#111111] border border-[#27272A] hover:border-[#7C3AED]/60 transition-all duration-300 shadow-xl group text-left">
                    
                    {/* Header info */}
                    <div className="flex items-center justify-between gap-2 mb-2 font-mono text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#7C3AED]/20 text-[#8B5CF6] font-semibold border border-[#7C3AED]/40">
                        {milestone.year}
                      </span>
                      <span className="text-[#06B6D4] text-[11px] font-medium">
                        {milestone.level}
                      </span>
                    </div>

                    {/* Title & Institution */}
                    <h3 className="font-space text-lg sm:text-xl font-bold text-white group-hover:text-[#8B5CF6] transition-colors mt-2">
                      {milestone.title}
                    </h3>
                    <p className="font-mono text-xs text-[#A1A1AA] mt-1 mb-3">
                      {milestone.institution}
                    </p>

                    {/* Metric Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#0A0A0A] border border-[#27272A] text-xs font-mono font-bold text-white mb-3">
                      <span className="text-[#06B6D4]">Score:</span>
                      <span className="text-[#8B5CF6]">{milestone.metric}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light mb-4">
                      {milestone.description}
                    </p>

                    {/* Highlights */}
                    <div className="pt-3 border-t border-[#27272A] flex flex-wrap gap-1.5">
                      {milestone.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-[#0A0A0A] border border-[#27272A] text-[11px] font-mono text-zinc-300"
                        >
                          {h}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
