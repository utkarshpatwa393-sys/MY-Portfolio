import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  tag = "SECTION",
  title = "HEADING",
  subtitle = "",
  align = "center", // "center" | "left"
  number = "01",
}) {
  const isCenter = align === "center";

  return (
    <div className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto' : 'text-left'} max-w-3xl`}>
      {/* HUD Pill Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-mono tracking-widest uppercase mb-3 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
        <span>SYS.SEC // {number} — {tag}</span>
      </motion.div>

      {/* Main Title with Cinematic Typography */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl md:text-5xl font-cinzel font-black tracking-wider text-white uppercase glow-text-subtle"
      >
        {title}
      </motion.h2>

      {/* Animated Red Line with Rune Diamond */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`flex items-center gap-2 my-4 ${isCenter ? 'justify-center' : 'justify-start'}`}
      >
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-red-600" />
        <div className="w-2 h-2 rotate-45 bg-red-500 shadow-[0_0_8px_#ff1e27]" />
        <div className="h-[1px] w-24 bg-gradient-to-r from-red-600 to-transparent" />
      </motion.div>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-slate-400 text-sm md:text-base font-sans font-light leading-relaxed max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
