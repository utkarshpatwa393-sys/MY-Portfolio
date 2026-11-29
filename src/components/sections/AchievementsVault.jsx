import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Award,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Medal,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { achievementCategories, achievementsData } from '../../data/achievements';

export default function AchievementsVault({ soundEffects }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredAchievements = achievementsData.filter(
    (a) => activeCategory === 'all' || a.category === activeCategory
  );

  return (
    <section id="vault" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="RECOGNITION"
        number="07"
        title="Verified Achievements & Honors"
        subtitle="National entrance test results, academic board distinctions, and competitive programming milestones."
      />

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {achievementCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                if (soundEffects?.playClick) soundEffects.playClick(600);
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

      {/* Clean Bento Grid of Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {filteredAchievements.map((item) => (
          <CardTilt
            key={item.id}
            className="p-6 rounded-2xl bg-[#111111] border border-[#27272A] hover:border-[#7C3AED]/50 transition-all duration-300 shadow-xl flex flex-col justify-between group"
          >
            <div>
              {/* Header Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#7C3AED]/15 text-[#8B5CF6] border border-[#7C3AED]/30 uppercase">
                  {item.category}
                </span>
                <span className="font-mono text-xs text-[#06B6D4] font-medium">
                  {item.year}
                </span>
              </div>

              {/* Title & Metric */}
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] border border-[#27272A] flex items-center justify-center flex-shrink-0 text-[#8B5CF6] group-hover:border-[#7C3AED]/60">
                  <Trophy className="w-5 h-5 text-[#06B6D4]" />
                </div>
                <div>
                  <h4 className="font-space text-lg font-bold text-white group-hover:text-[#8B5CF6] transition-colors leading-snug">
                    {item.title}
                  </h4>
                  <span className="font-mono text-xs text-[#8B5CF6] font-semibold block mt-0.5">
                    {item.issuer}
                  </span>
                </div>
              </div>

              {/* Score / Highlight */}
              <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#27272A] mb-4 font-mono text-xs">
                <span className="text-[#A1A1AA] block text-[10px]">RECORDED BENCHMARK:</span>
                <span className="text-base font-bold text-white">{item.score}</span>
              </div>

              {/* Description */}
              <p className="text-xs text-[#A1A1AA] leading-relaxed font-light mb-4">
                {item.description}
              </p>
            </div>

            {/* Verification Footer */}
            <div className="pt-3 border-t border-[#27272A] flex items-center justify-between font-mono text-[11px]">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Credential</span>
              </span>
              <span className="text-zinc-500">{item.status || 'Active'}</span>
            </div>
          </CardTilt>
        ))}
      </div>
    </section>
  );
}
