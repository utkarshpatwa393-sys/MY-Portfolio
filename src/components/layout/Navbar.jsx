import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileDown } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'chronicles', label: 'Journey' },
  { id: 'academics', label: 'Academics' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'arena', label: 'Coding' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection = 'hero',
  isScrolled = false,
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
          ? 'py-3 bg-[#050505]/85 backdrop-blur-xl border-b border-[#27272A]/80 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo / Monogram */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-[#111111] border border-[#7C3AED]/60 flex items-center justify-center transition-all duration-200 group-hover:border-[#8B5CF6] group-hover:shadow-[0_0_15px_rgba(124,58,237,0.4)]">
            <span className="font-space text-xs font-bold text-white tracking-wider">
              UP
            </span>
          </div>
          <div className="hidden sm:block">
            <span className="block font-space text-sm font-bold tracking-tight text-white group-hover:text-[#8B5CF6] transition-colors">
              Utkarsh Patwa
            </span>
            <span className="block font-mono text-[10px] text-[#06B6D4] tracking-wider uppercase">
              B.Tech CSE (AI/ML)
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#111111]/90 border border-[#27272A] backdrop-blur-md shadow-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-full bg-[#7C3AED]/25 border border-[#7C3AED]/70 shadow-[0_0_12px_rgba(124,58,237,0.3)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="flex items-center gap-2.5">
          <a
            href="/Utkarsh_Patwa_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Utkarsh_Patwa_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111116] hover:bg-[#181822] border border-[#27272A] hover:border-[#00F5A0]/60 text-[#00F5A0] text-xs font-mono font-medium transition-all duration-200 shadow-sm"
            title="Download Resume"
          >
            <span>Resume</span>
            <FileDown className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#7C3AED]/20 hover:bg-[#7C3AED]/35 border border-[#7C3AED]/50 hover:border-[#8B5CF6] text-white font-mono text-xs font-semibold tracking-wider transition-all duration-200 shadow-[0_0_12px_rgba(124,58,237,0.25)] hover:shadow-[0_0_18px_rgba(124,58,237,0.4)]"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#06B6D4]" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden p-2 rounded-lg bg-[#111111] border border-[#27272A] text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle mobile navigation menu"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#0A0A0A]/95 border-b border-[#27272A] backdrop-blur-2xl px-6 py-6"
          >
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="px-4 py-2.5 rounded-lg text-left font-mono text-sm text-slate-200 hover:bg-[#111111] hover:text-[#8B5CF6] border border-transparent hover:border-[#27272A] transition-all"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('contact')}
                className="mt-2 w-full py-2.5 rounded-lg bg-[#7C3AED] text-white font-mono text-xs font-bold tracking-wider uppercase text-center shadow-lg"
              >
                Get In Touch →
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
