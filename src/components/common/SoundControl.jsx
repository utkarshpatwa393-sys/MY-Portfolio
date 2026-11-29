import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function SoundControl({ isSoundEnabled, toggleSound, onHover }) {
  return (
    <button
      onClick={toggleSound}
      onMouseEnter={onHover}
      className={`relative group flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 text-xs font-mono tracking-wider ${
        isSoundEnabled
          ? 'bg-[#7C3AED]/20 border-[#7C3AED]/60 text-white shadow-[0_0_12px_rgba(124,58,237,0.35)]'
          : 'bg-[#0A0A0A]/80 border-[#27272A] text-slate-400 hover:border-[#7C3AED] hover:text-white'
      }`}
      title={isSoundEnabled ? "Mute Ambient FX" : "Enable Ambient FX"}
      aria-label="Toggle Ambient Audio"
    >
      {isSoundEnabled ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#06B6D4] animate-pulse" />
          <span className="hidden sm:inline">FX: LIVE</span>
          
          {/* Animated Mini Equalizer Bars */}
          <div className="flex items-end gap-0.5 h-3 ml-0.5">
            <span className="w-0.5 bg-[#7C3AED] animate-[pulse_0.6s_ease-in-out_infinite] h-2" />
            <span className="w-0.5 bg-[#06B6D4] animate-[pulse_0.9s_ease-in-out_infinite_0.2s] h-3" />
            <span className="w-0.5 bg-[#8B5CF6] animate-[pulse_0.7s_ease-in-out_infinite_0.4s] h-1.5" />
          </div>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#7C3AED] transition-colors" />
          <span className="hidden sm:inline">FX: OFF</span>
        </>
      )}
    </button>
  );
}
