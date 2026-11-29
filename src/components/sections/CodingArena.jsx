import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Terminal,
  RefreshCw,
  TrendingUp,
  CheckCircle2,
  Code2,
} from 'lucide-react';
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';
import {
  GithubIcon,
  LeetCodeIcon,
  CodeforcesIcon,
  CodechefIcon,
} from '../common/BrandIcons';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { codingPlatformsConfig } from '../../data/codingStats';
import { useLiveCodingStats } from '../../hooks/useLiveCodingStats';

const CustomRatingTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#27272A] shadow-xl font-mono text-xs">
        <p className="text-white font-bold mb-1.5 border-b border-[#27272A] pb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center gap-2 my-0.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-[#A1A1AA]">{entry.name}:</span>
            <span className="text-white font-bold">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function CodingArena({ soundEffects }) {
  const { stats, isSyncingAll, syncStatusText, lastSyncTime, triggerManualSync } = useLiveCodingStats();

  const getPlatformIcon = (id) => {
    switch (id) {
      case 'github':
        return GithubIcon;
      case 'leetcode':
        return LeetCodeIcon;
      case 'codechef':
        return CodechefIcon;
      case 'codeforces':
        return CodeforcesIcon;
      default:
        return Terminal;
    }
  };

  const cfHistory = [
    { contest: 'Initial Rating', rating: 800, date: 'Semester 1' },
    { contest: 'Contest Round 1', rating: 950, date: 'Semester 1' },
    { contest: 'Contest Round 2', rating: 1100, date: 'Semester 2' },
    { contest: 'Current Active', rating: 1220, date: 'Semester 2' },
  ];

  return (
    <section id="arena" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="PROBLEM SOLVING"
        number="06"
        title="Coding Profiles & Stats"
        subtitle="Active practice across competitive programming platforms and open-source software development."
      />

      {/* Sync Status Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#111111] border border-[#27272A] mb-10 shadow-lg text-left">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <span className="font-mono text-xs text-white font-bold tracking-wider block">
              VERIFIED DEVELOPER HANDLES
            </span>
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              LeetCode: Utkarsh_Patwa2025 • GitHub: utkarshpatwa393-sys • CodeChef: utkarsh_patwa • Codeforces: UTKARSHPATWA2026
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lastSyncTime && (
            <span className="text-[11px] font-mono text-[#A1A1AA] hidden md:inline">
              LAST CHECK: {lastSyncTime} IST
            </span>
          )}

          <button
            onClick={() => {
              if (soundEffects?.playClick) soundEffects.playClick(650);
              triggerManualSync();
            }}
            disabled={isSyncingAll}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-bold tracking-wider uppercase transition-all bg-[#7C3AED] hover:bg-[#8B5CF6] text-white shadow-md"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin' : ''}`} />
            <span>{syncStatusText}</span>
          </button>
        </div>
      </div>

      {/* 4 Platform Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {codingPlatformsConfig.map((platform) => {
          const IconComp = getPlatformIcon(platform.id);
          const platformStats = stats[platform.id]?.data || {};
          const isSyncing = stats[platform.id]?.isLoading;

          return (
            <CardTilt
              key={platform.id}
              className="p-6 rounded-2xl bg-[#111111] border border-[#27272A] hover:border-[#7C3AED]/50 transition-all duration-300 shadow-xl flex flex-col justify-between text-left group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center p-2 border"
                    style={{
                      backgroundColor: `${platform.themeColor || '#7C3AED'}15`,
                      borderColor: `${platform.themeColor || '#7C3AED'}40`,
                    }}
                  >
                    <IconComp className="w-5 h-5" style={{ color: platform.themeColor || '#7C3AED' }} />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase">
                    {platform.category}
                  </span>
                </div>

                {/* Name & Handle */}
                <h4 className="font-space text-lg font-bold text-white group-hover:text-[#8B5CF6] transition-colors">
                  {platform.name}
                </h4>
                <p className="font-mono text-xs text-[#06B6D4] mb-4">
                  @{platform.username}
                </p>

                {/* Primary Metric */}
                <div className="p-3.5 rounded-xl bg-[#0A0A0A] border border-[#27272A] mb-4 font-mono">
                  <span className="text-[10px] text-[#A1A1AA] uppercase block">
                    {platform.ratingLabel || 'STATUS'}
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-xl font-bold text-white">
                      {isSyncing ? 'Syncing...' : platformStats.rating || platform.fallbackRating}
                    </span>
                  </div>
                </div>

                {/* Secondary Metrics */}
                <div className="space-y-1.5 text-xs font-mono text-zinc-400">
                  {platform.metrics?.map((m, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="text-[#A1A1AA]">{m.label}:</span>
                      <span className="text-white font-medium truncate max-w-[120px]">
                        {platformStats[m.key] || m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Profile Link */}
              <div className="pt-4 mt-6 border-t border-[#27272A]">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs font-mono text-slate-300 hover:text-white group/link transition-colors"
                >
                  <span>View Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#06B6D4] group-hover/link:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </CardTilt>
          );
        })}
      </div>

      {/* Rating Journey / Growth Chart */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#27272A] shadow-xl text-left">
        <div className="flex items-center justify-between mb-6 border-b border-[#27272A] pb-4">
          <div>
            <h4 className="font-space text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#8B5CF6]" />
              Competitive Rating Trajectory
            </h4>
            <p className="font-mono text-xs text-[#A1A1AA] mt-0.5">
              Consistent participation across algorithmic contests and rating milestones
            </p>
          </div>
          <span className="font-mono text-xs text-[#06B6D4] font-semibold">
            ACTIVE TRACK
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cfHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="arenaRatingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
              <XAxis dataKey="contest" stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <YAxis domain={[700, 1400]} stroke="#A1A1AA" tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <Tooltip content={<CustomRatingTooltip />} />
              <Area type="monotone" dataKey="rating" stroke="#8B5CF6" strokeWidth={2.5} fill="url(#arenaRatingGrad)" name="Rating" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
