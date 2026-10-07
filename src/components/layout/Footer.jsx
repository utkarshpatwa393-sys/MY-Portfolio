import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart, Terminal, Shield, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, CodeforcesIcon, CodechefIcon, InstagramIcon } from '../common/BrandIcons';
import { socialLinks } from '../../data/socialLinks';


export default function Footer({ soundEffects }) {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setIstTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    if (soundEffects?.playClick) soundEffects.playClick(650);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#040306] border-t border-red-950/80 pt-16 pb-12 overflow-hidden text-slate-400">
      
      {/* Animated Blood-Red Circuit Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent shadow-[0_0_10px_#ff1e27] animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center justify-between pb-12 border-b border-white/5">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded bg-red-950/70 border border-red-500/50 flex items-center justify-center text-white font-cinzel font-black">
                UP
              </div>
              <h3 className="font-cinzel text-xl font-bold tracking-wider text-white">
                UTKARSH PATWA
              </h3>
            </div>
            <p className="text-xs font-mono text-red-400/90 tracking-widest uppercase mb-1">
              B.Tech CSE (AI/ML) // 2nd Year
            </p>
            <p className="text-xs text-slate-400 max-w-sm">
              Mirai School of Technology & AKTU • Building high-performance software, algorithmic mastery, and digital realms.
            </p>
          </div>

          {/* Live Command Clock & Tagline */}
          <div className="text-center md:text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-red-900/40 text-xs font-mono mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-slate-300">COMMAND TIME (IST):</span>
              <span className="text-red-400 font-bold">{istTime || '00:00:00'}</span>
            </div>
            <p className="text-sm font-sans italic text-slate-300">
              "Built with curiosity, caffeine & code."
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-2">
              {socialLinks.filter(s => s.url).map((item) => {
                let IconComponent = ExternalLink;
                if (item.id === 'github') IconComponent = GithubIcon;
                if (item.id === 'linkedin') IconComponent = LinkedinIcon;
                if (item.id === 'leetcode') IconComponent = LeetCodeIcon;
                if (item.id === 'codeforces') IconComponent = CodeforcesIcon;
                if (item.id === 'codechef') IconComponent = CodechefIcon;
                if (item.id === 'instagram') IconComponent = InstagramIcon;

                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-black/50 border border-slate-800 hover:border-red-500 hover:text-red-400 text-slate-400 transition-all hover:scale-110"
                    title={`Visit ${item.name}`}
                    aria-label={item.name}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded bg-red-950/40 border border-red-500/30 hover:border-red-500 hover:bg-red-950/80 text-xs font-mono text-white transition-all group"
            >
              <span>RETURN TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-red-500 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>
            © {new Date().getFullYear()} Utkarsh Patwa. All digital rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="hover:text-red-400 transition-colors">OS VERSION 2.0.4</span>
            <span>•</span>
            <span className="hover:text-red-400 transition-colors">SECURITY LEVEL 02</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
