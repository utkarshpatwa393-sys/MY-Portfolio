import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Terminal,
  FileCode,
  Layout,
  Atom,
  Server,
  Database,
  BrainCircuit,
  GitBranch,
  Network,
  Cpu,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { skillCategories, skillsList } from '../../data/skills';

const ICON_MAP = {
  code: Code,
  terminal: Terminal,
  'file-code': FileCode,
  layout: Layout,
  atom: Atom,
  server: Server,
  database: Database,
  'brain-circuit': BrainCircuit,
  'git-branch': GitBranch,
  network: Network,
};

export default function SkillsArsenal({ soundEffects }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = skillsList.filter(
    (s) => activeCategory === 'all' || s.category === activeCategory
  );

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="TECHNICAL SKILLS"
        number="04"
        title="Skills & Technologies"
        subtitle="Core competencies across programming languages, full-stack frameworks, databases, and software fundamentals."
      />

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {skillCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                if (soundEffects?.playClick) soundEffects.playClick(620);
                setActiveCategory(cat.id);
              }}
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all uppercase ${
                isActive
                  ? 'bg-[#7C3AED] text-white font-bold shadow-[0_0_15px_rgba(124,58,237,0.4)] border border-[#8B5CF6]'
                  : 'bg-[#111111] text-[#A1A1AA] hover:text-white border border-[#27272A] hover:border-[#7C3AED]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Modern Grid of Skill Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredSkills.map((skill) => {
          const IconComp = ICON_MAP[skill.icon] || Code;

          return (
            <CardTilt
              key={skill.id}
              className="p-5 rounded-2xl bg-[#111111] border border-[#27272A] hover:border-[#7C3AED]/50 transition-all duration-200 shadow-lg group flex flex-col justify-between"
            >
              <div>
                {/* Header with Icon & Proficiency Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] border border-[#27272A] group-hover:border-[#7C3AED]/70 flex items-center justify-center text-[#8B5CF6] transition-colors">
                    <IconComp className="w-5 h-5 text-[#06B6D4]" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#7C3AED]/15 text-[#8B5CF6] border border-[#7C3AED]/30">
                    {skill.level}
                  </span>
                </div>

                {/* Skill Name */}
                <h4 className="font-space text-lg font-bold text-white group-hover:text-[#8B5CF6] transition-colors">
                  {skill.name}
                </h4>
                <p className="text-xs text-[#A1A1AA] font-mono mt-0.5 mb-3">
                  {skill.category.toUpperCase()}
                </p>

                {/* Short Description */}
                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-4">
                  {skill.description}
                </p>
              </div>

              {/* Progress meter */}
              <div className="pt-3 border-t border-[#27272A]/70">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1.5">
                  <span>Proficiency</span>
                  <span className="text-[#06B6D4] font-bold">{skill.proficiency}%</span>
                </div>
                <div className="h-1.5 bg-[#0A0A0A] rounded-full overflow-hidden border border-[#27272A]">
                  <div
                    className="h-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] rounded-full"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>
            </CardTilt>
          );
        })}
      </div>
    </section>
  );
}
