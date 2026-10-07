import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Shield, Sparkles } from 'lucide-react';

const BOOT_LOGS = [
  "INITIALIZING UTKARSH OS v2.0...",
  "CALIBRATING NEURAL ARCHITECTURE...",
  "SYNCHRONIZING AKTU & MIRAI RECORDS...",
  "ESTABLISHING SECURE ARENA CHANNELS...",
  "LOADING BLOOD-RED CINEMATIC MATRIX...",
  "SYSTEM ONLINE // WELCOME TO MY WORLD",
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentLogIdx, setCurrentLogIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1800; // 1.8s fast bootloader

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      const logIndex = Math.min(
        BOOT_LOGS.length - 1,
        Math.floor((pct / 100) * BOOT_LOGS.length)
      );
      setCurrentLogIdx(logIndex);

      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(onComplete, 400);
        }, 250);
      }
    }, 25);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#030305] text-white px-6 overflow-hidden"
        >
          {/* Background Radial Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-red-600/10 blur-[120px] pointer-events-none animate-pulse" />

          {/* Central Monogram / Singularity */}
          <div className="relative mb-8 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-red-500/30 flex items-center justify-center bg-red-950/30 shadow-[0_0_30px_rgba(229,9,20,0.4)]">
              <span className="font-cinzel text-2xl font-black text-white tracking-widest glow-text-red">
                UP
              </span>
            </div>
            {/* Spinning Radar Ring */}
            <div className="absolute inset-[-10px] rounded-full border border-dashed border-red-500/40 animate-spin" style={{ animationDuration: '8s' }} />
          </div>

          {/* OS Title */}
          <h1 className="font-cinzel text-xl md:text-2xl font-bold tracking-[0.3em] uppercase text-white mb-2 glow-text-subtle text-center">
            UTKARSH PATWA
          </h1>
          <p className="font-mono text-xs text-red-500 tracking-widest uppercase mb-8">
            CSE — AI/ML // DIGITAL REALM
          </p>

          {/* Progress Bar Container */}
          <div className="w-full max-w-md">
            <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-2">
              <span className="text-red-400 font-semibold">{BOOT_LOGS[currentLogIdx]}</span>
              <span className="text-white font-bold">{progress}%</span>
            </div>

            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-red-900/50 p-[1px]">
              <div
                className="h-full bg-gradient-to-r from-red-700 via-red-500 to-white rounded-full transition-all duration-75 shadow-[0_0_12px_#ff1e27]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Skip Button for Instant Entrance */}
          <button
            onClick={() => {
              setIsDone(true);
              onComplete();
            }}
            className="mt-8 px-4 py-1.5 rounded text-xs font-mono tracking-widest text-slate-400 hover:text-white border border-slate-800 hover:border-red-500/60 transition-all uppercase"
          >
            [ SKIP BOOT SEQUENCE → ]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
