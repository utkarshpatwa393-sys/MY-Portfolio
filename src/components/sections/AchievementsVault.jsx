import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Unlock,
  ShieldAlert,
  Award,
  Trophy,
  Sparkles,
  CheckCircle,
  FileLock,
  Layers,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import SectionHeading from '../common/SectionHeading';
import CardTilt from '../common/CardTilt';
import { achievementCategories, achievementsData } from '../../data/achievements';

export default function AchievementsVault({ soundEffects }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  const handleUnlock = () => {
    setIsUnlocked(true);
    if (soundEffects?.playVaultUnlock) {
      soundEffects.playVaultUnlock();
    }

    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#e50914', '#ff1e27', '#ffffff', '#8a0303'],
      });
    } catch {
      // ignore
    }
  };

  const filteredAchievements = achievementsData.filter(
    (a) => activeCategory === 'all' || a.category === activeCategory
  );

  return (
    <section id="vault" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="SECURITY LEVEL 02"
        number="08"
        title="ACHIEVEMENTS VAULT"
        subtitle="Cryptographically sealed academic distinctions, competitive programming milestones, and encrypted future missions."
      />

      {/* Locked Vault Gate State */}
      {!isUnlocked ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-8 sm:p-14 rounded-2xl bg-[#0a070e]/95 border-2 border-red-900/60 shadow-[0_0_50px_rgba(229,9,20,0.3)] text-center max-w-2xl mx-auto relative overflow-hidden"
        >
          {/* Pulsing Lock Aura */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-red-950/60 border-2 border-red-500/60 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(229,9,20,0.6)] animate-pulse">
            <Lock className="w-10 h-10 text-red-500" />
          </div>

          <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white mb-2 tracking-wide">
            VAULT PROTOCOL SEALED
          </h3>
          <p className="text-xs sm:text-sm font-mono text-slate-400 mb-8 max-w-md mx-auto">
            Classified verification records for Utkarsh Patwa. Click to decrypt and inspect credentials.
          </p>

          <button
            onClick={handleUnlock}
            onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
            className="px-8 py-4 rounded bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white font-cinzel font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_25px_rgba(229,9,20,0.7)] hover:shadow-[0_0_40px_rgba(255,30,39,1)] hover:scale-105 active:scale-95"
          >
            [ UNLOCK VAULT ARCHIVES ]
          </button>
        </motion.div>
      ) : (
        /* Unlocked Vault Experience */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Unlocked Confirmation Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-red-950/40 border border-red-500/50 mb-10 shadow-[0_0_20px_rgba(229,9,20,0.2)]">
            <div className="flex items-center gap-3">
              <Unlock className="w-5 h-5 text-emerald-400" />
              <div>
                <span className="font-mono text-xs text-white font-bold tracking-wider block">
                  VAULT ACCESS: DECRYPTED & VERIFIED
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Authentication timestamp: {new Date().getFullYear()} // System Level 02
                </span>
              </div>
            </div>

            {/* Lock button */}
            <button
              onClick={() => setIsUnlocked(false)}
              className="px-3 py-1 rounded bg-black/60 border border-slate-800 text-[11px] font-mono text-slate-400 hover:text-white hover:border-red-500"
            >
              [ RE-SEAL VAULT ]
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {achievementCategories.map((cat) => {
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

          {/* Achievement Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAchievements.map((item) => (
              <CardTilt
                key={item.id}
                className={`p-6 rounded-xl bg-[#09070c]/90 border transition-all duration-300 flex flex-col justify-between shadow-xl ${
                  item.isClassified
                    ? 'border-slate-800/80 bg-black/40 opacity-75'
                    : 'border-red-950/80 hover:border-red-500/60'
                }`}
              >
                <div>
                  {/* Status badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        item.isClassified
                          ? 'bg-slate-900 border border-slate-700 text-slate-500'
                          : 'bg-red-950/60 border border-red-500/50 text-red-400 shadow-[0_0_10px_rgba(229,9,20,0.3)]'
                      }`}
                    >
                      {item.isClassified ? (
                        <FileLock className="w-5 h-5" />
                      ) : (
                        <Trophy className="w-5 h-5" />
                      )}
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-mono tracking-wider font-bold uppercase border ${
                        item.isClassified
                          ? 'bg-slate-900 text-slate-400 border-slate-700'
                          : 'bg-red-950/80 text-red-300 border-red-500/40'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="font-cinzel text-lg font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs font-mono text-red-400/80 mb-3">{item.issuer}</p>

                  {/* Description */}
                  <p className="text-xs text-slate-400 leading-relaxed font-light mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Metric Strip */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">CREDENTIAL:</span>
                  <span
                    className={`font-bold ${
                      item.isClassified ? 'text-amber-400/90' : 'text-emerald-400'
                    }`}
                  >
                    {item.metrics}
                  </span>
                </div>
              </CardTilt>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
}
