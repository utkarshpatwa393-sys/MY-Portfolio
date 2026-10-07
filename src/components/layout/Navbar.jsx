import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Shield,
  Terminal,
  Volume2,
  VolumeX,
  MousePointer,
  Sparkles,
} from 'lucide-react';
import SoundControl from '../common/SoundControl';

const NAV_ITEMS = [
  { id: 'hero', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'chronicles', label: 'JOURNEY' },
  { id: 'academics', label: 'ACADEMICS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'arena', label: 'ARENA' },
  { id: 'vault', label: 'VAULT' },
  { id: 'command-center', label: 'COMMAND' },
  { id: 'contact', label: 'TRANSMIT' },
];

export default function Navbar({
  activeSection = 'hero',
  isScrolled = false,
  isSoundEnabled,
  toggleSound,
  isCursorEnabled,
  toggleCursor,
  soundEffects,
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    if (soundEffects?.playClick) soundEffects.playClick(600);
    setIsMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-[#070509]/85 backdrop-blur-xl border-b border-red-950/60 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo / Monogram */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-2.5 group text-left focus:outline-none"
        >
          <div className="relative w-9 h-9 rounded bg-red-950/60 border border-red-500/40 flex items-center justify-center transition-all duration-300 group-hover:border-red-500 group-hover:shadow-[0_0_15px_rgba(229,9,20,0.6)]">
            <span className="font-cinzel text-sm font-black text-white tracking-widest">
              UP
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
          </div>
          <div>
            <span className="block font-cinzel text-sm font-bold tracking-wider text-white group-hover:text-red-400 transition-colors">
              UTKARSH PATWA
            </span>
            <span className="block font-mono text-[10px] text-red-500/80 tracking-widest uppercase">
              B.TECH CSE — AI/ML
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-black/40 border border-white/5 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-red-900/80 via-red-600/80 to-red-900/80 border border-red-500/80 shadow-[0_0_12px_rgba(229,9,20,0.5)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Audio, Cursor Toggle & Mobile Trigger */}
        <div className="flex items-center gap-2">
          {/* Sound Control */}
          <SoundControl
            isSoundEnabled={isSoundEnabled}
            toggleSound={toggleSound}
            onHover={() => soundEffects?.playHover && soundEffects.playHover()}
          />

          {/* Cursor Toggle (Desktop only) */}
          <button
            onClick={toggleCursor}
            onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
            className={`hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono border transition-all ${
              isCursorEnabled
                ? 'bg-black/60 border-slate-800 text-slate-300 hover:border-red-500/40'
                : 'bg-red-950/60 border-red-500/60 text-red-300'
            }`}
            title={isCursorEnabled ? "Disable Cinematic Snake Cursor" : "Enable Cinematic Snake Cursor"}
            aria-label="Toggle Snake Cursor"
          >
            <MousePointer className="w-3.5 h-3.5 text-red-500" />
            <span className="hidden lg:inline">{isCursorEnabled ? "SNAKE" : "STANDARD"}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              if (soundEffects?.playClick) soundEffects.playClick(700);
              setIsMobileOpen(!isMobileOpen);
            }}
            className="xl:hidden p-2 rounded-lg bg-black/60 border border-slate-800 text-slate-300 hover:text-white hover:border-red-500 transition-colors"
            aria-label="Open Navigation Menu"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden bg-[#070509]/95 backdrop-blur-2xl border-b border-red-900/60 px-4 pt-3 pb-6 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2 mb-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-4 py-2.5 rounded text-left text-xs font-mono tracking-wider transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-red-950/80 text-white border border-red-500 shadow-[0_0_12px_rgba(229,9,20,0.4)]'
                        : 'bg-black/40 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>SYS STATUS: ACTIVE</span>
              <span>LEVEL 02 DEV</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
