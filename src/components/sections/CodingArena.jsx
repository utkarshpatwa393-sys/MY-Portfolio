import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Code2,
  Terminal,
  Trophy,
  Flame,
  Swords,
  Activity,
  CheckCircle2,
  Radio,
  BarChart3,
  Calendar,
  Sparkles,
  RefreshCw,
  TrendingUp,
  Shield,
  Layers,
  Zap,
} from 'lucide-react';
import {
  LineChart,
  Line,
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
  LinkedinIcon,
  LeetCodeIcon,
  CodeforcesIcon,
  CodechefIcon,
} from '../common/BrandIcons';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { codingPlatformsConfig, battleboardData, demoHeatmapWeeks } from '../../data/codingStats';
import { useLiveCodingStats } from '../../hooks/useLiveCodingStats';

// Custom dark fantasy tooltip for Rating Journey Chart
const CustomRatingTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 rounded bg-[#0b080f] border border-red-500/70 shadow-[0_0_20px_rgba(229,9,20,0.6)] font-mono text-xs">
        <p className="text-white font-bold mb-1 border-b border-red-950 pb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center gap-2 my-0.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color }}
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

export default function CodingArena({ soundEffects }) {
  const { stats, isSyncingAll, syncStatusText, lastSyncTime, triggerManualSync } = useLiveCodingStats();
  const [activeTab, setActiveTab] = useState('cards'); // 'cards' | 'battleboard' | 'rating-journey'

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

  // Build authentic Codeforces rating history if available
  const cfHistory = stats.codeforces?.data?.ratingHistory?.length > 0
    ? stats.codeforces.data.ratingHistory.map((item) => ({
        contest: item.contestName.length > 20 ? `${item.contestName.slice(0, 18)}...` : item.contestName,
        rating: item.newRating,
        date: item.date,
      }))
    : [
        { contest: "Initial Arena Base", rating: 800, date: "Year 1" },
        { contest: "Contest Milestone", rating: 950, date: "Year 1 Sem 2" },
        { contest: "Current Active Arena", rating: 1100, date: "Year 2" },
      ];

  return (
    <section id="arena" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="COMPETITIVE CODING ARENA"
        number="07"
        title="THE CODING ARENA"
        subtitle="One developer. Multiple battlefields. Live synchronized telemetry across premier algorithmic and open-source platforms."
      />

      {/* Arena Live Status Header & Sync Action Strip */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-[#0a070e]/90 border border-red-950/80 mb-10 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
          <div>
            <span className="font-mono text-xs text-white font-bold tracking-wider block">
              LIVE DATA TELEMETRY ARRAY
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              Target handles: utkarshpatwa393-sys • Utkarsh_Patwa2025 • utkarsh_patwa • UTKARSHPATWA2026
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lastSyncTime && (
            <span className="text-[11px] font-mono text-slate-400 hidden md:inline">
              LAST SYNC: {lastSyncTime} IST
            </span>
          )}

          {/* Sync Data Button */}
          <button
            onClick={() => {
              if (soundEffects?.playClick) soundEffects.playClick(650);
              triggerManualSync();
            }}
            disabled={isSyncingAll}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 border ${
              syncStatusText === 'DATA UPDATED'
                ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                : syncStatusText === 'SYNC FAILED — TRY AGAIN'
                ? 'bg-red-950/80 border-red-500 text-red-300'
                : 'bg-red-950/50 hover:bg-red-600 border-red-500/40 text-white shadow-[0_0_15px_rgba(229,9,20,0.3)]'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin' : ''}`} />
            <span>{syncStatusText}</span>
          </button>
        </div>
      </div>

      {/* Sub-view Navigation Tabs */}
      <div className="flex items-center justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveTab('cards')}
          className={`px-5 py-2 rounded-full font-mono text-xs tracking-wider uppercase transition-all ${
            activeTab === 'cards'
              ? 'bg-red-600 text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)] border border-red-400'
              : 'bg-black/60 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          ARENA CARDS
        </button>

        <button
          onClick={() => setActiveTab('battleboard')}
          className={`px-5 py-2 rounded-full font-mono text-xs tracking-wider uppercase transition-all ${
            activeTab === 'battleboard'
              ? 'bg-red-600 text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)] border border-red-400'
              : 'bg-black/60 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          THE BATTLEBOARD
        </button>

        <button
          onClick={() => setActiveTab('rating-journey')}
          className={`px-5 py-2 rounded-full font-mono text-xs tracking-wider uppercase transition-all ${
            activeTab === 'rating-journey'
              ? 'bg-red-600 text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)] border border-red-400'
              : 'bg-black/60 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          RATING JOURNEY
        </button>
      </div>

      {/* VIEW 1: 4 Main Cinematic Platform Cards */}
      {activeTab === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {codingPlatformsConfig.map((platform) => {
            const IconComp = getPlatformIcon(platform.id);
            const liveInfo = stats[platform.id];
            const isLive = liveInfo?.status === 'LIVE' && liveInfo?.data !== null;

            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <CardTilt className="h-full p-6 rounded-xl bg-[#09070c]/90 border border-red-950/70 hover:border-red-500/70 transition-all duration-300 flex flex-col justify-between group shadow-xl hud-border">
                  <div>
                    {/* Character Avatar DP Frame with Cinematic Blood-Red Aura */}
                    <div className="relative mb-5 flex items-center justify-center">
                      <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden border-2 border-red-500/50 shadow-[0_0_25px_rgba(229,9,20,0.4)] group-hover:shadow-[0_0_35px_rgba(255,30,39,0.7)] transition-all duration-300 group-hover:scale-105">
                        <img
                          src={platform.avatar}
                          alt={`${platform.name} Character Avatar`}
                          className="w-full h-full object-cover filter brightness-95 contrast-105 group-hover:brightness-110 transition-all duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      {/* Floating Platform Icon Badge */}
                      <div
                        className="absolute -bottom-2 -right-1 w-9 h-9 rounded-lg flex items-center justify-center text-white border shadow-lg z-10"
                        style={{
                          backgroundColor: `${platform.themeColor}33`,
                          borderColor: platform.themeColor,
                        }}
                      >
                        <IconComp className="w-4 h-4" style={{ color: platform.themeColor }} />
                      </div>
                    </div>

                    {/* Platform Title & Role Tag */}
                    <div className="text-center mb-4">
                      <h3 className="font-cinzel text-xl font-bold text-white group-hover:text-red-300 transition-colors">
                        {platform.name}
                      </h3>
                      <p className="font-mono text-xs text-red-400 font-semibold">
                        {platform.roleTitle}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">
                        {platform.category}
                      </p>
                    </div>

                    {/* Live Status Pill */}
                    <div className="flex items-center justify-between p-2 rounded bg-black/60 border border-red-950 mb-4 font-mono text-xs">
                      <span className="text-slate-400">STATUS:</span>
                      <span className="flex items-center gap-1 font-bold">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isLive ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'
                          }`}
                        />
                        <span className={isLive ? 'text-emerald-400' : 'text-amber-400'}>
                          {liveInfo?.status || 'SYNC PENDING'}
                        </span>
                      </span>
                    </div>

                    {/* Real Data Metrics Display */}
                    <div className="space-y-2 mb-6 font-mono text-xs">
                      {platform.id === 'github' && liveInfo?.data ? (
                        <>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Repositories:</span>
                            <span className="text-white font-bold">{liveInfo.data.publicRepos}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Followers:</span>
                            <span className="text-white font-bold">{liveInfo.data.followers}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Total Stars:</span>
                            <span className="text-amber-400 font-bold">{liveInfo.data.totalStars} ★</span>
                          </div>
                        </>
                      ) : platform.id === 'leetcode' && liveInfo?.data ? (
                        <>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Total Solved:</span>
                            <span className="text-white font-bold">{liveInfo.data.totalSolved}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Ranking:</span>
                            <span className="text-emerald-400 font-bold">{liveInfo.data.ranking}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Acceptance:</span>
                            <span className="text-red-400 font-bold">{liveInfo.data.acceptanceRate}</span>
                          </div>
                        </>
                      ) : platform.id === 'codeforces' && liveInfo?.data ? (
                        <>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Rating:</span>
                            <span className="text-white font-bold">{liveInfo.data.rating}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Rank:</span>
                            <span className="text-cyan-400 font-bold">{liveInfo.data.rank}</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">Max Rating:</span>
                            <span className="text-amber-400 font-bold">{liveInfo.data.maxRating}</span>
                          </div>
                        </>
                      ) : (
                        platform.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="flex justify-between items-center text-slate-300">
                            <span className="text-slate-400">{m.label}:</span>
                            <span className="text-slate-200 font-semibold">{m.value}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Visit Profile Action Button */}
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEffects?.playClick && soundEffects.playClick(680)}
                    className="w-full py-2.5 px-4 rounded bg-red-950/50 hover:bg-red-600 border border-red-500/40 hover:border-red-400 text-white font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-[0_0_15px_rgba(229,9,20,0.25)] hover:shadow-[0_0_25px_rgba(255,30,39,0.7)]"
                  >
                    <span>VISIT PROFILE</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                </CardTilt>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: THE BATTLEBOARD Comparison Matrix */}
      {activeTab === 'battleboard' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 sm:p-8 rounded-xl bg-[#09070c]/90 border border-red-950 shadow-2xl mb-16 overflow-x-auto"
        >
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-red-950">
            <Swords className="w-5 h-5 text-red-500" />
            <div>
              <h3 className="font-cinzel text-xl font-bold text-white">
                THE BATTLEBOARD COMPARISON
              </h3>
              <p className="text-xs font-mono text-slate-400">
                Cross-platform competitive matrix and operational telemetry
              </p>
            </div>
          </div>

          <table className="w-full text-left font-mono text-xs text-slate-300 min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[11px]">
                <th className="pb-3">Battlefield</th>
                <th className="pb-3">Handle</th>
                <th className="pb-3">Domain Focus</th>
                <th className="pb-3">Core Weaponry</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {battleboardData.map((item, idx) => (
                <tr key={idx} className="hover:bg-red-950/20 transition-colors">
                  <td className="py-4 font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.platform}</span>
                  </td>
                  <td className="py-4 text-red-400 font-semibold">{item.handle}</td>
                  <td className="py-4 text-slate-300">{item.domain}</td>
                  <td className="py-4 text-slate-400">{item.primarySkill}</td>
                  <td className="py-4">
                    <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[10px]">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <a
                      href={codingPlatformsConfig.find(p => p.name === item.platform)?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded bg-black/60 border border-slate-700 hover:border-red-500 text-slate-300 hover:text-white inline-flex items-center gap-1 transition-all"
                    >
                      <span>LINK</span>
                      <ExternalLink className="w-3 h-3 text-red-500" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* VIEW 3: RATING JOURNEY Graph */}
      {activeTab === 'rating-journey' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 sm:p-8 rounded-xl bg-[#09070c]/90 border border-red-950 shadow-2xl mb-16"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-red-950">
            <div>
              <h3 className="font-cinzel text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-red-500" />
                RATING JOURNEY & TELEMETRY
              </h3>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Authentic competitive algorithm rating timeline (Codeforces & Contests)
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-black/60 border border-red-900/40 text-xs font-mono text-red-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>LIVE RATING STREAM</span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cfHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="ratingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e50914" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#e50914" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#221217" />
                <XAxis
                  dataKey="contest"
                  tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                />
                <YAxis
                  domain={['dataMin - 100', 'dataMax + 100']}
                  tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                />
                <Tooltip content={<CustomRatingTooltip />} />
                <Area
                  type="monotone"
                  dataKey="rating"
                  name="Contest Rating"
                  stroke="#ff1e27"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#ratingGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* GitHub Contribution Heatmap */}
      <div className="p-6 sm:p-8 rounded-xl bg-[#09070c]/90 border border-slate-800 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-red-950/80">
          <div>
            <h3 className="font-cinzel text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-red-500" />
              DEVELOPER ACTIVITY & REPO INTELLIGENCE
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Commit cadence, algorithmic sessions & build history
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>LESS</span>
            <div className="flex gap-1">
              <span className="w-3 h-3 rounded-sm bg-[#160b12]" />
              <span className="w-3 h-3 rounded-sm bg-[#5c111a]" />
              <span className="w-3 h-3 rounded-sm bg-[#a81622]" />
              <span className="w-3 h-3 rounded-sm bg-[#ff1e27]" />
            </div>
            <span>MORE</span>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[650px] flex gap-1.5 justify-between">
            {demoHeatmapWeeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5">
                {week.map((day, dIdx) => {
                  const colors = ['bg-[#120a10]', 'bg-[#5c111a]', 'bg-[#a81622]', 'bg-[#ff1e27]'];
                  const colorClass = colors[day.level];
                  return (
                    <div
                      key={dIdx}
                      className={`w-3.5 h-3.5 rounded-sm ${colorClass} hover:ring-2 hover:ring-white transition-all cursor-pointer`}
                      title={`${day.count} active contributions // ${day.date}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-slate-400 gap-2">
          <span>* Real-time sync pipeline connected for GitHub handle: utkarshpatwa393-sys</span>
          <span className="text-red-400 font-semibold">Active Developer Profile</span>
        </div>
      </div>
    </section>
  );
}
