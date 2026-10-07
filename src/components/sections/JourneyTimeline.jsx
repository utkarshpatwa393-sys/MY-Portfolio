import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Target,
  ShieldAlert,
  Cpu,
  Flame,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { academicData } from '../../data/academicData';

const ICONS_MAP = {
  'graduation-cap': GraduationCap,
  'award': Award,
  'target': Target,
  'shield-alert': ShieldAlert,
  'cpu': Cpu,
  'flame': Flame,
};

export default function JourneyTimeline({ soundEffects }) {
  return (
    <section id="chronicles" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <SectionHeading
        tag="THE CHRONICLES"
        number="03"
        title="ASCENT TIMELINE"
        subtitle="The chronological pathway from foundational school academics to engineering crucible and modern AI exploration."
      />

      <div className="relative mt-12">
        {/* Central Glowing Crimson Timeline Bar */}
        <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-red-900 via-red-500 to-red-950 shadow-[0_0_12px_rgba(229,9,20,0.5)]" />

        <div className="space-y-12">
          {academicData.timelineEvents.map((event, idx) => {
            const IconComponent = ICONS_MAP[event.icon] || GraduationCap;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? 'sm:flex-row-reverse' : ''
                } gap-6 sm:gap-0`}
              >
                {/* Center Glowing Rune Marker */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0d070f] border-2 border-red-500 flex items-center justify-center shadow-[0_0_18px_#ff1e27] z-20">
                  <IconComponent className="w-4 h-4 text-red-400" />
                </div>

                {/* Milestone Content Card */}
                <div
                  className={`pl-12 sm:pl-0 sm:w-1/2 ${
                    isEven ? 'sm:pl-10' : 'sm:pr-10 sm:text-right'
                  }`}
                >
                  <div className="p-6 rounded-xl bg-[#0a070e]/90 border border-red-950/70 hover:border-red-500/50 transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)] group">
                    
                    {/* Header tags */}
                    <div
                      className={`flex items-center gap-2 mb-2 font-mono text-xs ${
                        isEven ? 'justify-start' : 'sm:justify-end'
                      }`}
                    >
                      <span className="text-red-500 font-bold">{event.stage}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 uppercase">{event.category}</span>
                    </div>

                    {/* Main Title */}
                    <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white group-hover:text-red-300 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-xs font-mono text-red-400/90 mb-3">
                      {event.subtitle}
                    </p>

                    {/* Score Badge */}
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded bg-red-950/60 border border-red-500/30 text-xs font-mono font-bold text-white mb-3 shadow-[0_0_10px_rgba(229,9,20,0.2)]`}
                    >
                      <span className="text-red-400">BENCHMARK:</span>
                      <span>{event.score}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                      {event.description}
                    </p>

                    {/* Highlight Pill */}
                    <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-slate-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                      <span className="truncate">{event.highlight}</span>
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
