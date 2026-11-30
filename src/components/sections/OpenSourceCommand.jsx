import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitPullRequest,
  GitMerge,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Terminal,
  Layers,
  ArrowUpRight,
  Code2,
} from 'lucide-react';
import {
  COMPANIES_CONFIG,
  VERIFIED_PRS,
  OPEN_SOURCE_METRICS,
} from '../../data/openSourcePRs';
import { GithubIcon } from '../common/BrandIcons';

/**
 * Open Source Command Center — Big Tech Engineering Contributions
 * Features 3D glassmorphic cards, company filter tabs, verified PR pills,
 * and authentic upstream engineering stats across Meta, Apple, Microsoft, NVIDIA, Amazon & Google.
 */
export default function OpenSourceCommand({ soundEffects }) {
  const [activeCompany, setActiveCompany] = useState('all');

  const filteredPRs =
    activeCompany === 'all'
      ? VERIFIED_PRS
      : VERIFIED_PRS.filter((pr) => pr.company === activeCompany);

  const currentCompanyConfig =
    COMPANIES_CONFIG[activeCompany] || COMPANIES_CONFIG.all;

  const handleCompanySelect = (companyId) => {
    if (soundEffects?.playClick) {
      soundEffects.playClick();
    }
    setActiveCompany(companyId);
  };

  return (
    <section
      id="open-source"
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Ambient 3D Glow Backdrops */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] blur-[150px] pointer-events-none -z-10 transition-colors duration-700 opacity-25"
        style={{
          background: `radial-gradient(circle, ${currentCompanyConfig.color || '#7C3AED'} 0%, transparent 70%)`,
        }}
      />

      {/* Header Singularity */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111115] border border-[#27272A] text-xs font-mono text-[#06B6D4] shadow-lg">
          <GitMerge className="w-3.5 h-3.5 text-[#00F5A0] animate-pulse" />
          <span>PRODUCTION-GRADE OPEN SOURCE ARSENAL</span>
          <span className="text-zinc-600">•</span>
          <span className="text-emerald-400 font-semibold">100% MERGE RATE</span>
        </div>

        <h2 className="font-space text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
          Upstream <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#00F5A0]">Big Tech</span> Contributions
        </h2>

        <p className="font-sans text-sm sm:text-base text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed font-light">
          Verified code contributions and merged pull requests authored by{' '}
          <strong className="text-white font-medium">Utkarsh Patwa</strong> in production systems across{' '}
          <span className="text-zinc-200">Meta, Apple, Adobe, Microsoft, NVIDIA, Amazon AWS, and Google</span>.
        </p>

        {/* Global Metric Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6">
          <div className="p-4 rounded-2xl bg-[#0D0D11]/80 border border-[#27272A] backdrop-blur-md shadow-lg">
            <div className="font-space text-2xl sm:text-3xl font-bold text-white">
              {OPEN_SOURCE_METRICS.totalMerged}
            </div>
            <div className="text-xs font-mono text-[#00F5A0] mt-1 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Upstream Merged PRs
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D0D11]/80 border border-[#27272A] backdrop-blur-md shadow-lg">
            <div className="font-space text-2xl sm:text-3xl font-bold text-[#06B6D4]">
              {OPEN_SOURCE_METRICS.mergeRate}
            </div>
            <div className="text-xs font-mono text-zinc-400 mt-1">
              Zero Rejected PRs
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D0D11]/80 border border-[#27272A] backdrop-blur-md shadow-lg">
            <div className="font-space text-2xl sm:text-3xl font-bold text-[#8B5CF6]">
              {OPEN_SOURCE_METRICS.companiesCount}
            </div>
            <div className="text-xs font-mono text-zinc-400 mt-1">
              Big Tech Ecosystems
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D0D11]/80 border border-[#27272A] backdrop-blur-md shadow-lg">
            <div className="font-space text-2xl sm:text-3xl font-bold text-[#F43F5E]">
              {OPEN_SOURCE_METRICS.impactedDevelopers}
            </div>
            <div className="text-xs font-mono text-zinc-400 mt-1">
              Global Runtime Reach
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Company Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        {Object.values(COMPANIES_CONFIG).map((company) => {
          const isActive = activeCompany === company.id;
          return (
            <button
              key={company.id}
              onClick={() => handleCompanySelect(company.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-space font-medium transition-all duration-300 flex items-center gap-2 border ${
                isActive
                  ? 'bg-[#181820] text-white border-[#7C3AED] shadow-[0_0_20px_rgba(124,58,237,0.35)] scale-105'
                  : 'bg-[#0E0E12]/80 hover:bg-[#14141A] text-zinc-400 hover:text-white border-[#27272A]'
              }`}
            >
              <span>{company.name}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                  isActive
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-[#1E1E24] text-zinc-400'
                }`}
              >
                {company.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main 3D Glassmorphic Command Card */}
      <motion.div
        layout
        className="relative rounded-3xl bg-[#09090D]/85 border border-[#27272A]/80 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl p-6 sm:p-8 lg:p-10 overflow-hidden"
      >
        {/* Subtle Inner Glass Refraction & Cyber Borders */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/60 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#7C3AED]/50 to-transparent" />

        {/* Card Header Ribbon */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#27272A]/70">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-400 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-[#06B6D4]" />
                {currentCompanyConfig.org || 'GLOBAL BIG TECH ECOSYSTEM'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#181822] border border-[#27272A] text-[11px] font-mono text-zinc-400">
                {currentCompanyConfig.repo || 'multi-repo'}
              </span>
            </div>

            <h3 className="font-space text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
              <span>{filteredPRs.length} Merged Pull Requests</span>
              <span className="px-3 py-1 rounded-full bg-[#00F5A0]/10 border border-[#00F5A0]/30 text-[#00F5A0] text-xs font-mono font-bold shadow-[0_0_12px_rgba(0,245,160,0.25)]">
                {currentCompanyConfig.badge || 'VERIFIED'}
              </span>
            </h3>
          </div>

          {/* GitHub Profile Quick Link */}
          <a
            href={OPEN_SOURCE_METRICS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#13131A] hover:bg-[#1A1A24] border border-[#27272A] hover:border-[#7C3AED] text-xs font-mono text-slate-300 hover:text-white transition-all duration-200 self-start md:self-auto shadow-md"
          >
            <GithubIcon className="w-4 h-4 text-[#7C3AED]" />
            <span>@{OPEN_SOURCE_METRICS.githubHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
          </a>
        </div>

        {/* PR Pills Grid — Matching the 3D Glass Pill Aesthetic */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 pt-8">
          <AnimatePresence mode="popLayout">
            {filteredPRs.map((pr, index) => (
              <motion.div
                key={pr.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group relative rounded-2xl bg-[#121218]/70 hover:bg-[#171722]/90 border border-[#27272A]/70 hover:border-[#7C3AED]/70 p-5 transition-all duration-300 shadow-md hover:shadow-[0_8px_30px_rgba(124,58,237,0.15)] flex flex-col justify-between"
              >
                {/* Top Row: 3D Git Node + Function/PR + Merged Badge */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      {/* Glowing 3D Glass Purple Node Sphere */}
                      <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6D28D9] via-[#8B5CF6] to-[#A78BFA] p-[1px] shadow-[0_0_15px_rgba(139,92,246,0.5)] flex items-center justify-center shrink-0">
                        <div className="w-full h-full rounded-xl bg-[#0F0F14]/80 backdrop-blur-sm flex items-center justify-center">
                          <GitPullRequest className="w-5 h-5 text-[#C084FC] group-hover:rotate-12 transition-transform duration-300" />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-space font-bold text-base sm:text-lg text-white group-hover:text-[#38BDF8] transition-colors">
                            {pr.prNumber}
                          </span>
                          <span className="text-zinc-500">•</span>
                          <span className="font-mono text-xs sm:text-sm font-semibold text-zinc-200">
                            {pr.hookOrFeature}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-zinc-500 block">
                          {pr.repo}
                        </span>
                      </div>
                    </div>

                    {/* Merged Pill Badge */}
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00F5A0]/10 border border-[#00F5A0]/30 text-[#00F5A0] text-[10px] font-mono font-bold tracking-wider shrink-0 shadow-[0_0_10px_rgba(0,245,160,0.2)]">
                      <CheckCircle2 className="w-3 h-3" />
                      MERGED
                    </span>
                  </div>

                  {/* Summary Description */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light mb-4">
                    {pr.summary}
                  </p>
                </div>

                {/* Bottom Row: Tech Tags & Git Diff Stats */}
                <div className="pt-3 border-t border-[#1F1F28] flex items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex flex-wrap gap-1.5">
                    {pr.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-[#181822] text-zinc-400 text-[10px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-emerald-400 font-semibold text-[11px]">
                      {pr.linesDiff}
                    </span>
                    <a
                      href={pr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-[#20202C] transition-colors"
                      title="Inspect Pull Request on GitHub"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Author Credentials Pill — Identical to Reference Image */}
        <div className="relative z-10 mt-8 pt-6 border-t border-[#27272A]/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#111116] border border-[#27272A] shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-space text-sm font-semibold text-white">
              Utkarsh Patwa
            </span>
            <span className="text-zinc-600 font-mono text-xs">|</span>
            <span className="font-mono text-xs text-[#06B6D4]">
              @{OPEN_SOURCE_METRICS.githubHandle}
            </span>
            <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />
          </div>

          <div className="text-xs font-mono text-zinc-500 text-center sm:text-right">
            Verified Git commits cryptographically signed & upstream-merged.
          </div>
        </div>
      </motion.div>
    </section>
  );
}
