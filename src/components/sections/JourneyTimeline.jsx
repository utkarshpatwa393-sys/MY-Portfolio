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
    year: '2023 - Present',
    level: 'Undergraduate Degree',
    title: 'B.Tech in Computer Science & Engineering (AI/ML)',
    institution: 'Mirai School of Technology & Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    metric: 'Current SGPA: 8.0 (Mirai) / 7.5 (AKTU)',
    description: 'Pursuing foundational computer science, object-oriented design, advanced data structures, and machine learning specializations.',
    highlights: ['DSA with C++', 'Full-Stack Web Engineering', 'Machine Learning Foundations'],
    icon: Cpu,
  },
  {
    year: '2023',
    level: 'National Competitive Exam',
    title: 'Joint Entrance Examination (JEE Main)',
    institution: 'National Testing Agency (NTA)',
    metric: '90.0% Percentile',
    description: 'Qualified premier national engineering competitive examination testing advanced Physics, Chemistry, and Mathematics.',
    highlights: ['Qualified for Advanced', 'Top 10% nationally in PCM rigor'],
    icon: Target,
  },
  {
    year: '2022 - 2023',
    level: 'Senior Secondary Education',
    title: 'Class 12th Board Examination (CBSE)',
    institution: 'Senior Secondary School, Delhi',
    metric: '89.2% Aggregate',
    description: 'Specialized in Physics, Chemistry, and Mathematics stream with high academic distinction.',
    highlights: ['Distinction in Mathematics', 'Physics & Chemistry Core Honors'],
    icon: Award,
  },
  {
    year: '2020 - 2021',
    level: 'Secondary Education',
    title: 'Class 10th Board Examination (CBSE)',
    institution: 'Secondary School, Delhi',
    metric: '87.4% Aggregate',
    description: 'Built solid foundational roots across science, mathematics, and analytical reasoning.',
    highlights: ['Academic Excellence Award', 'High Distinction in Science'],
    icon: GraduationCap,
  },
];

export default function JourneyTimeline() {
  return (
    <section id="chronicles" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <SectionHeading
        tag="ACADEMIC JOURNEY"
        number="02"
        title="Education & Milestones"
        subtitle="A chronological progression from foundational secondary education to competitive engineering and AI studies."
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
