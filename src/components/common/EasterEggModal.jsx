import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skull, X, Terminal, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EasterEggModal({ playUnlockSound }) {
  const [isOpen, setIsOpen] = useState(false);
  const [cheatMode, setCheatMode] = useState('');
  const [inputBuffer, setInputBuffer] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      const newBuffer = (inputBuffer + e.key.toLowerCase()).slice(-12);
      setInputBuffer(newBuffer);

      if (newBuffer.endsWith('red') || newBuffer.endsWith('blood')) {
        triggerEasterEgg('CRIMSON OVERDRIVE PROTOCOL');
      } else if (newBuffer.endsWith('matrix')) {
        triggerEasterEgg('CYBER MATRIX SIMULATION');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputBuffer]);

  const triggerEasterEgg = (mode) => {
    setCheatMode(mode);
    setIsOpen(true);
    if (playUnlockSound) playUnlockSound();

    try {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ff1e27', '#e50914', '#ffffff', '#8a0303'],
      });
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg p-6 rounded-lg bg-[#0c080d] border-2 border-red-500 shadow-[0_0_50px_rgba(229,9,20,0.6)]"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-white hover:bg-red-950/60"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded bg-red-950/80 border border-red-500/50 text-red-500 animate-pulse">
                <Skull className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-cinzel font-bold text-white tracking-wider">
                  CLASSIFIED ACCESS GRANTED
                </h3>
                <p className="text-xs font-mono text-red-400">{cheatMode}</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-3 font-mono text-xs text-slate-300 bg-black/60 p-4 rounded border border-red-900/40">
              <p className="text-red-400 font-bold">
                &gt; USER AUTHENTICATED: UTKARSH_DEV_LEVEL_MAX
              </p>
              <p>
                You discovered the hidden developer override sequence! Utkarsh's neural architecture is running at 100% capacity.
              </p>
              <div className="p-2 rounded bg-red-950/30 border border-red-500/30 flex items-center gap-2 text-red-300">
                <ShieldCheck className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>Override Status: All Secret Protocols Unlocked.</span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-500 text-white font-mono text-xs tracking-wider uppercase shadow-[0_0_15px_rgba(229,9,20,0.5)]"
              >
                RETURN TO COMMAND CENTER
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
