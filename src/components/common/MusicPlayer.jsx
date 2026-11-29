import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ musicHook }) {
  const {
    isPlaying,
    isMuted,
    togglePlay,
    toggleMute,
  } = musicHook;

  // Ultra-minimal floating audio toggle in bottom-right corner — zero intrusive popups or banners
  return (
    <div className="fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-2">
      <button
        onClick={isPlaying ? togglePlay : togglePlay}
        className="p-2.5 rounded-full bg-[#111111]/90 border border-[#27272A] hover:border-[#7C3AED] text-[#A1A1AA] hover:text-white backdrop-blur-md shadow-lg transition-all duration-200 group"
        aria-label={isPlaying ? 'Pause background ambience' : 'Play ambient audio'}
        title={isPlaying ? 'Mute Atmosphere' : 'Play Subtle Atmosphere'}
      >
        {isPlaying && !isMuted ? (
          <Volume2 className="w-4 h-4 text-[#06B6D4] animate-pulse" />
        ) : (
          <VolumeX className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300" />
        )}
      </button>
    </div>
  );
}
