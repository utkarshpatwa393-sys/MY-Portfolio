import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EasterEggModal({ playUnlockSound }) {
  const [isOpen, setIsOpen] = useState(false);
  const [cheatMode, setCheatMode] = useState('');
  const [inputBuffer, setInputBuffer] = useState('');

  const triggerEasterEgg = useCallback((mode) => {
    setCheatMode(mode);
    setIsOpen(true);
    if (playUnlockSound) playUnlockSound();

    try {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#06B6D4', '#8B5CF6', '#FFFFFF'],
      });
    } catch {
      // ignore
    }
  }, [playUnlockSound]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      const newBuffer = (inputBuffer + e.key.toLowerCase()).slice(-12);
      setInputBuffer(newBuffer);

      if (newBuffer.endsWith('synth') || newBuffer.endsWith('cyber')) {
        triggerEasterEgg('SYNTHWAVE COMMAND OVERDRIVE');
      } else if (newBuffer.endsWith('matrix') || newBuffer.endsWith('patwa')) {
        triggerEasterEgg('NEURAL MATRIX SIMULATION');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputBuffer, triggerEasterEgg]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg p-6 rounded-xl bg-[#111111] border-2 border-[#7C3AED]/70 shadow-[0_0_50px_rgba(124,58,237,0.4)]"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-white hover:bg-[#7C3AED]/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-lg bg-[#7C3AED]/20 border border-[#7C3AED]/50 text-[#06B6D4] animate-pulse">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-cinzel font-bold text-white tracking-wider">
                  CLASSIFIED ACCESS GRANTED
                </h3>
                <p className="text-xs font-mono text-[#06B6D4]">{cheatMode}</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-3 font-mono text-xs text-slate-300 bg-[#0A0A0A] p-4 rounded-lg border border-[#27272A]">
              <p className="text-[#8B5CF6] font-bold">
                &gt; USER AUTHENTICATED: UTKARSH_DEV_LEVEL_MAX
              </p>
              <p className="text-[#A1A1AA]">
                You discovered the hidden developer override sequence! Utkarsh's neural command architecture is operating at 100% capacity.
              </p>
              <div className="p-2.5 rounded bg-[#7C3AED]/15 border border-[#7C3AED]/30 flex items-center gap-2 text-white">
                <ShieldCheck className="w-4 h-4 text-[#06B6D4] flex-shrink-0" />
                <span>Override Status: All Secret Protocols Unlocked.</span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#8B5CF6] hover:to-[#7C3AED] border border-[#8B5CF6] text-white font-mono text-xs font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all"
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
