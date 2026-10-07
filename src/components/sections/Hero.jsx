import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Flame,
  Terminal,
  Shield,
  Sparkles,
  ChevronDown,
  Activity,
  Cpu,
  GraduationCap,
} from 'lucide-react';
import { profileData } from '../../data/profile';

export default function Hero({ soundEffects }) {
  const scrollToSection = (id) => {
    if (soundEffects?.playClick) soundEffects.playClick(580);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden"
    >
      {/* Central Heartbeat Singularity Glow */}
      <motion.div
        initial={{ scale: 0.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-red-600/20 via-red-950/30 to-transparent blur-[140px] pointer-events-none animate-blood-pulse"
      />

      {/* Heartbeat Rune Point */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/40 text-red-400 text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(229,9,20,0.4)]"
      >
        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
        <span>SYS.ONLINE // NEURAL LINK ESTABLISHED</span>
      </motion.div>

      {/* Main Name Heading with Blood-Red Stacked Cinematic Typography */}
      <div className="relative mb-6 select-none">
        
        {/* First Line: UTKARSH */}
        <motion.div
          initial={{ opacity: 0, y: 25, letterSpacing: "0.4em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.2em" }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-block"
        >
          <h2 className="font-cinzel text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[0.2em] text-slate-100 uppercase drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
            UTKARSH
          </h2>
        </motion.div>

        {/* Second Line: PATWA (Visually larger, stronger, blood-red glowing centerpiece with light sweep) */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-[-4px] sm:mt-[-10px] md:mt-[-16px]"
        >
          {/* Mirrored red aura background layer */}
          <div
            className="absolute inset-0 font-cinzel text-5xl sm:text-8xl md:text-9xl lg:text-[11rem] font-black tracking-tight text-red-600/30 blur-xl pointer-events-none uppercase -z-10"
            aria-hidden="true"
          >
            PATWA
          </div>

          <h1 className="relative font-cinzel text-5xl sm:text-8xl md:text-9xl lg:text-[11rem] font-black tracking-tight uppercase leading-none bg-gradient-to-b from-white via-red-100 to-red-600 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(229,9,20,0.8)] glow-text-red">
            PATWA
          </h1>

          {/* Animated Light Sweep Effect Bar */}
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "200%" }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", repeatDelay: 2.5 }}
            className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-25deg] pointer-events-none"
          />
        </motion.div>

        {/* Subtle Blood-Red Horizon Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="h-[1.5px] w-48 sm:w-80 mx-auto mt-3 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_#ff1e27]"
        />
      </div>

      {/* Subtitle / Role */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base md:text-lg font-mono text-slate-300 mb-6 max-w-3xl"
      >
        <span className="text-red-400 font-bold">B.Tech CSE — AI/ML</span>
        <span className="text-slate-600">•</span>
        <span className="text-slate-200">Full-Stack Developer</span>
        <span className="text-slate-600">•</span>
        <span className="text-red-300">Problem Solver</span>
        <span className="text-slate-600">•</span>
        <span className="text-slate-300">Builder</span>
      </motion.div>

      {/* Powerful Dynamic Developer Tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative inline-block mb-10 px-6 py-2 rounded-lg bg-black/40 border border-red-950/80 backdrop-blur-sm"
      >
        <p className="font-space text-lg sm:text-xl md:text-2xl font-semibold tracking-wider text-red-500 uppercase glow-text-subtle">
          "{profileData.tagline}"
        </p>
        <p className="text-xs text-slate-400 font-sans mt-1">
          {profileData.subTagline}
        </p>
      </motion.div>

      {/* Interactive CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="flex flex-wrap items-center justify-center gap-4 mb-16"
      >
        {/* Primary Blood Red Button */}
        <button
          onClick={() => scrollToSection('arena')}
          onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
          className="relative group px-7 py-3.5 rounded bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white font-cinzel font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_25px_rgba(229,9,20,0.6)] hover:shadow-[0_0_40px_rgba(255,30,39,0.9)] hover:scale-105 active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <span className="relative z-10 flex items-center gap-2">
            ENTER THE ARENA
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>

        {/* Secondary HUD Button */}
        <button
          onClick={() => scrollToSection('chronicles')}
          onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
          className="px-6 py-3.5 rounded bg-black/60 hover:bg-red-950/40 border border-red-900/60 hover:border-red-500 text-slate-300 hover:text-white font-mono text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,9,20,0.35)]"
        >
          EXPLORE CHRONICLES
        </button>

        {/* Tertiary Transmission Button */}
        <button
          onClick={() => scrollToSection('contact')}
          onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
          className="px-6 py-3.5 rounded bg-black/40 hover:bg-black/80 border border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white font-mono text-xs tracking-widest uppercase transition-all duration-300"
        >
          TRANSMIT MESSAGE
        </button>
      </motion.div>

      {/* Quick HUD Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-3 text-left"
      >
        <div className="p-3.5 rounded bg-[#0b080e]/80 border border-red-950/60 hover:border-red-500/40 transition-colors">
          <div className="flex items-center gap-2 text-red-500 text-xs font-mono mb-1">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>MIRAI TRACK</span>
          </div>
          <p className="text-xl font-mono font-bold text-white">8.0 SGPA</p>
          <p className="text-[10px] text-slate-400 font-mono">Sem 2 Peak Performance</p>
        </div>

        <div className="p-3.5 rounded bg-[#0b080e]/80 border border-red-950/60 hover:border-red-500/40 transition-colors">
          <div className="flex items-center gap-2 text-red-500 text-xs font-mono mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span>JEE MAIN</span>
          </div>
          <p className="text-xl font-mono font-bold text-white">90.0 %</p>
          <p className="text-[10px] text-slate-400 font-mono">National Benchmark</p>
        </div>

        <div className="p-3.5 rounded bg-[#0b080e]/80 border border-red-950/60 hover:border-red-500/40 transition-colors">
          <div className="flex items-center gap-2 text-red-500 text-xs font-mono mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>LEVEL</span>
          </div>
          <p className="text-xl font-mono font-bold text-white">DEVELOPER</p>
          <p className="text-[10px] text-slate-400 font-mono">Level 02 // 2nd Year</p>
        </div>

        <div className="p-3.5 rounded bg-[#0b080e]/80 border border-red-950/60 hover:border-red-500/40 transition-colors">
          <div className="flex items-center gap-2 text-red-500 text-xs font-mono mb-1">
            <Flame className="w-3.5 h-3.5" />
            <span>MISSION</span>
          </div>
          <p className="text-xl font-mono font-bold text-white">ACTIVE</p>
          <p className="text-[10px] text-slate-400 font-mono">Building • Learning</p>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <button
        onClick={() => scrollToSection('about')}
        className="mt-12 text-slate-500 hover:text-red-400 transition-colors animate-bounce p-2"
        aria-label="Scroll to About section"
      >
        <ChevronDown className="w-5 h-5" />
      </button>
    </section>
  );
}
