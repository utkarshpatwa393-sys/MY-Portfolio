import React, { useState, useEffect } from 'react';
import { ArrowUp, ExternalLink, Heart } from 'lucide-react';
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  CodeforcesIcon,
  CodechefIcon,
  InstagramIcon,
} from '../common/BrandIcons';
import { socialLinks } from '../../data/socialLinks';

const CURRENT_YEAR = new Date().getFullYear();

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
    <footer className="relative bg-[#050505] border-t border-[#27272A] pt-16 pb-12 overflow-hidden text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center justify-between pb-12 border-b border-[#27272A]">
          
          {/* Brand Info */}
          <div className="text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#111111] border border-[#7C3AED]/70 flex items-center justify-center text-white font-space font-bold shadow-[0_0_10px_rgba(124,58,237,0.3)]">
                UP
              </div>
              <h3 className="font-space text-lg font-bold tracking-tight text-white">
                Utkarsh Patwa
              </h3>
            </div>
            <p className="text-xs font-mono text-[#06B6D4] uppercase tracking-wider mb-1">
              B.Tech CSE (AI/ML) · Year 2
            </p>
            <p className="text-xs text-[#A1A1AA] max-w-sm font-light">
              Mirai School of Technology & AKTU • Building scalable web systems, algorithmic rigor, and AI applications.
            </p>
          </div>

          {/* Time & Location */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A] border border-[#27272A] text-xs font-mono mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-zinc-400">Delhi, India (IST):</span>
              <span className="text-[#06B6D4] font-bold">{istTime || '00:00:00'}</span>
            </div>
            <p className="text-xs text-zinc-400 font-light">
              Designed & Engineered with React, Vite & Tailwind CSS
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-2">
              {socialLinks.filter((s) => s.url).map((item) => {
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
                    className="p-2.5 rounded-xl bg-[#111111] border border-[#27272A] hover:border-[#7C3AED] hover:text-white text-[#A1A1AA] transition-all hover:scale-105"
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
              className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#7C3AED]" />
            </button>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 font-mono gap-4">
          <p>© {CURRENT_YEAR} Utkarsh Patwa. All rights reserved.</p>
          <a
            href="https://utkarshpatwa.online"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111116] border border-[#27272A] hover:border-[#06B6D4] text-zinc-400 hover:text-white transition-all duration-200 shadow-sm"
            title="Official Domain of Utkarsh Patwa"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[#06B6D4] font-semibold">utkarshpatwa.online</span>
            <span className="text-zinc-600">|</span>
            <span className="text-emerald-400 text-[10px] font-bold">DOMAIN ONLINE</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
