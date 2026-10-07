import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Terminal,
  FileCode,
  FileCode2,
  Layout,
  Palette,
  Atom,
  Server,
  Database,
  BrainCircuit,
  GitBranch,
  Network,
  Sparkles,
  Clock,
  FolderGit2,
  Cpu,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import {
  skillCategories,
  skillsList,
  pythonLibraries,
  currentlyLearningData,
} from '../../data/skills';

const ICON_MAP = {
  code: Code,
  terminal: Terminal,
  'file-code': FileCode,
  'file-code-2': FileCode2,
  layout: Layout,
  palette: Palette,
  atom: Atom,
  server: Server,
  database: Database,
  'brain-circuit': BrainCircuit,
  'git-branch': GitBranch,
  network: Network,
};

export default function SkillsArsenal({ soundEffects }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const filteredSkills = skillsList.filter(
    (s) => activeCategory === 'all' || s.category === activeCategory
  );

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="TECH ARSENAL"
        number="05"
        title="SKILL CONSTELLATION & STACK"
        subtitle="Transparent technical mastery levels across foundational programming, full-stack systems, databases, and AI exploration."
      />

      {/* Category Filter Tabs */}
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
              onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all uppercase ${
                isActive
                  ? 'bg-red-600 text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)] border border-red-400'
                  : 'bg-black/60 text-slate-400 hover:text-white border border-slate-800 hover:border-red-900/60'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Constellation / Tech Nodes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
        {filteredSkills.map((skill) => {
          const IconComp = ICON_MAP[skill.icon] || Code;
          const isHovered = hoveredSkill?.id === skill.id;

          // Status Badge Color Map
          const statusBadgeColor =
            skill.status === 'Building With'
              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
              : skill.status === 'Intermediate'
              ? 'bg-red-950/80 text-red-300 border-red-500/40'
              : 'bg-amber-950/80 text-amber-300 border-amber-500/40';

          return (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onMouseEnter={() => {
                setHoveredSkill(skill);
                if (soundEffects?.playHover) soundEffects.playHover();
              }}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <CardTilt className="h-full p-5 rounded-xl bg-[#09070c]/90 border border-red-950/60 hover:border-red-500/60 transition-all duration-300 flex flex-col justify-between group shadow-lg">
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-500/40 flex items-center justify-center text-red-400 group-hover:text-white group-hover:bg-red-600 transition-colors shadow-[0_0_10px_rgba(229,9,20,0.3)]">
                      <IconComp className="w-5 h-5" />
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider border ${statusBadgeColor}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {/* Skill Name */}
                  <h3 className="font-cinzel text-lg font-bold text-white group-hover:text-red-300 transition-colors mb-1">
                    {skill.name}
                  </h3>

                  {/* Experience period */}
                  <p className="text-[11px] font-mono text-red-400/80 mb-3 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-red-500" />
                    <span>Learning Journey: {skill.learningPeriod}</span>
                  </p>

                  {/* Description */}
                  <p className="text-xs text-slate-400 leading-relaxed font-light mb-4">
                    {skill.description}
                  </p>
                </div>

                {/* Projects using this skill */}
                <div className="pt-3 border-t border-slate-800/80">
                  <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    <FolderGit2 className="w-3 h-3 text-red-400" />
                    Active In:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {skill.projects.map((proj, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-2 py-0.5 rounded bg-black/60 border border-red-950 text-[10px] font-mono text-slate-300"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              </CardTilt>
            </motion.div>
          );
        })}
      </div>

      {/* Dynamic "Currently Learning" & Python Libraries Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Currently Learning Dynamic Tracker (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#09070c]/90 border border-slate-800 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-red-950/80">
            <div>
              <h3 className="font-cinzel text-xl font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-red-500 animate-pulse" />
                CURRENTLY LEARNING TRACKER
              </h3>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Active study objectives & execution progress
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-black/60 border border-red-900/40 text-[11px] font-mono text-red-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Last Updated: {currentlyLearningData.lastUpdated}</span>
            </div>
          </div>

          <div className="space-y-5">
            {currentlyLearningData.items.map((item, idx) => (
              <div key={idx} className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-white font-semibold">{item.skill}</span>
                  <span className="text-red-400 font-bold">{item.displayBar}</span>
                </div>
                
                {/* Visual Progress Bar */}
                <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-red-950">
                  <div
                    className="h-full bg-gradient-to-r from-red-800 via-red-600 to-red-400 rounded-full shadow-[0_0_8px_#ff1e27]"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>

                <p className="text-[11px] text-slate-400 font-light">
                  {item.status}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Python Libraries & Ecosystem (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-[#09070c]/90 border border-slate-800 shadow-2xl">
          <div className="mb-6 pb-4 border-b border-red-950/80">
            <h3 className="font-cinzel text-xl font-bold text-white flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-red-500" />
              PYTHON & AI ECOSYSTEM
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Configurable data architecture for Python libraries
            </p>
          </div>

          <div className="space-y-3">
            {pythonLibraries.map((lib, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-black/50 border border-red-950/60 hover:border-red-500/40 flex items-center justify-between transition-colors"
              >
                <div>
                  <h4 className="font-mono text-sm font-bold text-white">{lib.name}</h4>
                  <p className="text-[11px] text-slate-400 font-mono">{lib.category}</p>
                </div>

                <span className="px-2.5 py-1 rounded bg-red-950/40 border border-red-500/30 text-[10px] font-mono text-red-300 uppercase">
                  {lib.status}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[11px] font-mono text-slate-500 leading-relaxed">
            * Fully integrated with academic curricula and machine learning research labs in Year 2.
          </p>
        </div>

      </div>
    </section>
  );
}
