import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  tag = "SECTION",
  title = "HEADING",
  subtitle = "",
  align = "center",
  number = "01",
}) {
  const isCenter = align === "center";

  return (
    <div className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto' : 'text-left'} max-w-3xl`}>
      {/* Category Pill Tag */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111111] border border-[#27272A] text-[#06B6D4] text-xs font-mono tracking-widest uppercase mb-4 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
        <span>{number} · {tag}</span>
      </motion.div>

      {/* Main Title with Clean Modern Typography */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="text-3xl sm:text-4xl md:text-5xl font-space font-bold tracking-tight text-white"
      >
        {title}
      </motion.h2>

      {/* Subtle Purple to Cyan Gradient Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className={`h-[2px] w-16 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] my-3.5 ${
          isCenter ? 'mx-auto' : ''
        }`}
      />

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[#A1A1AA] text-sm md:text-base font-sans font-light leading-relaxed max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
