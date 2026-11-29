import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_LOGS = [
  "INITIALIZING PORTFOLIO...",
  "LOADING CORE MODULES...",
  "PREPARING ENVIRONMENT...",
  "WELCOME",
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentLogIdx, setCurrentLogIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const animFrameRef = useRef(null);

  useEffect(() => {
    // If navigating directly to a section hash (e.g. #contact) or already visited this session, skip instantly
    const hasHash = typeof window !== 'undefined' && window.location.hash?.length > 1;
    const alreadyVisited = typeof window !== 'undefined' && sessionStorage.getItem('utkarsh_os_initialized');

    if (hasHash || alreadyVisited) {
      setIsDone(true);
      onComplete();
      return;
    }

    const startTime = performance.now();
    const duration = 400; // Ultra-snappy 400ms clean intro

    const tick = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      const logIndex = Math.min(
        BOOT_LOGS.length - 1,
        Math.floor((pct / 100) * BOOT_LOGS.length)
      );
      setCurrentLogIdx(logIndex);

      if (pct >= 100) {
        setIsDone(true);
        sessionStorage.setItem('utkarsh_os_initialized', 'true');
        setTimeout(onComplete, 80);
      } else {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);

    // Escape or click instantly skips
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        skipBoot();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  const skipBoot = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setIsDone(true);
    sessionStorage.setItem('utkarsh_os_initialized', 'true');
    onComplete();
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#050505] text-white px-6 overflow-hidden select-none cursor-pointer"
          onClick={skipBoot}
        >
          {/* Central Monogram */}
          <div className="relative mb-6 flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl border border-[#7C3AED]/70 flex items-center justify-center bg-[#111111] shadow-[0_0_24px_rgba(124,58,237,0.35)]">
              <span className="font-space text-xl font-bold text-white tracking-wider">
                UP
              </span>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-space text-lg md:text-xl font-bold tracking-tight text-white mb-1 text-center">
            Utkarsh Patwa
          </h1>
          <p className="font-mono text-xs text-[#06B6D4] tracking-wider mb-6 text-center">
            B.Tech CSE (AI/ML)
          </p>

          {/* Minimalist Progress Bar */}
          <div className="w-56 h-1 bg-[#111111] rounded-full overflow-hidden border border-[#27272A] mb-3">
            <div
              className="h-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] rounded-full transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Status Message */}
          <div className="flex items-center justify-between w-56 font-mono text-[11px] text-zinc-400">
            <span>{BOOT_LOGS[currentLogIdx]}</span>
            <span className="text-[#8B5CF6] font-bold">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
