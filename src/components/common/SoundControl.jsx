import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function SoundControl({ isSoundEnabled, toggleSound, onHover }) {
  return (
    <button
      onClick={toggleSound}
      onMouseEnter={onHover}
      className={`relative group flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 text-xs font-mono tracking-wider ${
        isSoundEnabled
          ? 'bg-red-950/80 border-red-500 text-red-300 shadow-[0_0_15px_rgba(229,9,20,0.4)]'
          : 'bg-black/60 border-slate-800 text-slate-400 hover:border-red-900/60 hover:text-slate-200'
      }`}
      title={isSoundEnabled ? "Mute Ambient Sound" : "Enable Ambient Sound System"}
      aria-label="Toggle Ambient Audio"
    >
      {isSoundEnabled ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span className="hidden sm:inline">AUDIO: LIVE</span>
          
          {/* Animated Mini Equalizer Bars */}
          <div className="flex items-end gap-0.5 h-3 ml-0.5">
            <span className="w-0.5 bg-red-500 animate-[pulse_0.6s_ease-in-out_infinite] h-2" />
            <span className="w-0.5 bg-red-400 animate-[pulse_0.9s_ease-in-out_infinite_0.2s] h-3" />
            <span className="w-0.5 bg-red-500 animate-[pulse_0.7s_ease-in-out_infinite_0.4s] h-1.5" />
          </div>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-slate-500 group-hover:text-red-400 transition-colors" />
          <span className="hidden sm:inline">AUDIO: OFF</span>
        </>
      )}
    </button>
  );
}
