import { useState, useEffect, useRef, useCallback } from 'react';

const MUSIC_PREF_KEY = 'utkarsh_portfolio_music_enabled';
const MUSIC_VOL_KEY = 'utkarsh_portfolio_music_volume';

export function useBackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(MUSIC_VOL_KEY);
      if (saved !== null) {
        const val = parseFloat(saved);
        if (!isNaN(val) && val >= 0 && val <= 1) return val;
      }
    }
    return 0.65; // Default 65% volume
  });
  const [trackSource, setTrackSource] = useState('synth'); // 'audio-file' | 'synth'
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [frequencyData] = useState(() => new Uint8Array(16));

  const audioCtxRef = useRef(null);
  const audioElementRef = useRef(null);
  const analyserRef = useRef(null);
  const masterGainRef = useRef(null);
  const synthNodesRef = useRef([]);
  const synthIntervalRef = useRef(null);

  // Initialize Web Audio Context
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.8;

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(volume, ctx.currentTime);

        masterGain.connect(analyser);
        analyser.connect(ctx.destination);

        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        masterGainRef.current = masterGain;
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, [volume]);

  // Procedural Original 80s Supernatural Synthwave Atmosphere Engine
  const startProceduralSynth = useCallback(() => {
    try {
      const ctx = getAudioContext();
      if (!ctx || !masterGainRef.current) return;

      // Stop existing synth nodes if running
      synthNodesRef.current.forEach((n) => {
        try { n.stop?.(); n.disconnect?.(); } catch { /* ignore */ }
      });
      synthNodesRef.current = [];
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);

      // 1. Deep Analog Sub-Bass Drone (D1 / A1)
      const subBass = ctx.createOscillator();
      const subGain = ctx.createGain();
      subBass.type = 'sawtooth';
      subBass.frequency.setValueAtTime(36.71, ctx.currentTime); // D1 note

      const subFilter = ctx.createBiquadFilter();
      subFilter.type = 'lowpass';
      subFilter.frequency.setValueAtTime(120, ctx.currentTime);
      subFilter.Q.setValueAtTime(4, ctx.currentTime);

      subGain.gain.setValueAtTime(0.001, ctx.currentTime);
      subGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 3);

      subBass.connect(subFilter);
      subFilter.connect(subGain);
      subGain.connect(masterGainRef.current);
      subBass.start();
      synthNodesRef.current.push(subBass, subFilter, subGain);

      // 2. Warm Volumetric Pad (Ethereal D minor supernatural chord)
      const chordFrequencies = [146.83, 174.61, 220.00, 293.66]; // D3, F3, A3, D4
      chordFrequencies.forEach((freq, idx) => {
        const padOsc = ctx.createOscillator();
        const padGain = ctx.createGain();
        const padFilter = ctx.createBiquadFilter();

        padOsc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
        padOsc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 0.8, ctx.currentTime);

        padFilter.type = 'lowpass';
        padFilter.frequency.setValueAtTime(380, ctx.currentTime);
        padFilter.Q.setValueAtTime(2, ctx.currentTime);

        padGain.gain.setValueAtTime(0.001, ctx.currentTime);
        padGain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 4);

        padOsc.connect(padFilter);
        padFilter.connect(padGain);
        padGain.connect(masterGainRef.current);
        padOsc.start();
        synthNodesRef.current.push(padOsc, padFilter, padGain);
      });

      // 3. Slow 80s Arpeggiated Supernatural Pulse
      const arpNotes = [146.83, 220.00, 261.63, 293.66, 349.23, 293.66, 261.63, 220.00]; // D-A-C-D-F-D-C-A
      let arpStep = 0;

      const triggerArpStep = () => {
        if (!ctx || ctx.state !== 'running') return;
        const noteFreq = arpNotes[arpStep % arpNotes.length];
        arpStep++;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(noteFreq * 2, ctx.currentTime);

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(600 + Math.sin(Date.now() / 4000) * 300, ctx.currentTime);
        filter.Q.setValueAtTime(3, ctx.currentTime);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.028, ctx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGainRef.current);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.6);
      };

      synthIntervalRef.current = setInterval(triggerArpStep, 360); // Slow 80s hypnotic tempo
      setTrackSource('synth');
    } catch (e) {
      console.warn('Synth startup error:', e);
    }
  }, [getAudioContext]);

  // Stop procedural synth
  const stopProceduralSynth = useCallback(() => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    synthNodesRef.current.forEach((n) => {
      try { n.stop?.(); n.disconnect?.(); } catch { /* ignore */ }
    });
    synthNodesRef.current = [];
  }, []);

  // Check and Load Audio file /audio/background-music.mp3
  const playAudio = useCallback(async () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Check if /audio/background-music.mp3 is available
      if (!audioElementRef.current) {
        const audio = new Audio('/audio/background-music.mp3');
        audio.loop = true;
        audio.crossOrigin = 'anonymous';

        audio.addEventListener('error', () => {
          // File not present, smoothly fallback to procedural synth
          startProceduralSynth();
        });

        audioElementRef.current = audio;
      }

      const audio = audioElementRef.current;
      audio.volume = isMuted ? 0 : volume;

      try {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          await playPromise;
          setTrackSource('audio-file');
          // Connect to analyzer if not already connected
          if (ctx && masterGainRef.current && !audio._connectedToWebAudio) {
            try {
              const source = ctx.createMediaElementSource(audio);
              source.connect(masterGainRef.current);
              audio._connectedToWebAudio = true;
            } catch {
              // already connected or CORS fallback
            }
          }
        }
      } catch {
        // If file playback fails (e.g. 404), activate procedural synth
        startProceduralSynth();
      }

      setIsPlaying(true);
      setAudioBlocked(false);
      localStorage.setItem(MUSIC_PREF_KEY, 'true');
    } catch (err) {
      console.warn('Autoplay blocked or audio context suspended:', err);
      setAudioBlocked(true);
    }
  }, [getAudioContext, isMuted, volume, startProceduralSynth]);

  const pauseAudio = useCallback(() => {
    if (audioElementRef.current) {
      try { audioElementRef.current.pause(); } catch { /* ignore */ }
    }
    stopProceduralSynth();
    setIsPlaying(false);
    localStorage.setItem(MUSIC_PREF_KEY, 'false');
  }, [stopProceduralSynth]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }, [isPlaying, pauseAudio, playAudio]);

  const setVolume = useCallback((newVol) => {
    const clamped = Math.max(0, Math.min(1, newVol));
    setVolumeState(clamped);
    localStorage.setItem(MUSIC_VOL_KEY, clamped.toString());

    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        isMuted ? 0 : clamped,
        audioCtxRef.current.currentTime,
        0.05
      );
    }
    if (audioElementRef.current) {
      audioElementRef.current.volume = isMuted ? 0 : clamped;
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          next ? 0 : volume,
          audioCtxRef.current.currentTime,
          0.05
        );
      }
      if (audioElementRef.current) {
        audioElementRef.current.volume = next ? 0 : volume;
      }
      return next;
    });
  }, [volume]);

  // Clean Sound Effects for User Interactions
  const playClick = useCallback((freq = 520, type = 'sine') => {
    try {
      const ctx = getAudioContext();
      if (!ctx || isMuted) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.6, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.04 * volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch { /* ignore */ }
  }, [getAudioContext, isMuted, volume]);

  const playHover = useCallback(() => {
    try {
      const ctx = getAudioContext();
      if (!ctx || isMuted) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(587.33, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.015 * volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch { /* ignore */ }
  }, [getAudioContext, isMuted, volume]);

  const playVaultUnlock = useCallback(() => {
    try {
      const ctx = getAudioContext();
      if (!ctx || isMuted) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';

      osc.frequency.setValueAtTime(146.83, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(587.33, ctx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.06 * volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2200, ctx.currentTime + 0.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.42);
    } catch { /* ignore */ }
  }, [getAudioContext, isMuted, volume]);

  const playTransmissionSuccess = useCallback(() => {
    try {
      const ctx = getAudioContext();
      if (!ctx || isMuted) return;

      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

        gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.04 * volume, ctx.currentTime + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.35);
      });
    } catch { /* ignore */ }
  }, [getAudioContext, isMuted, volume]);

  const playTerminalKey = useCallback(() => {
    try {
      const ctx = getAudioContext();
      if (!ctx || isMuted) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      const randomFreq = 480 + Math.random() * 120;
      osc.frequency.setValueAtTime(randomFreq, ctx.currentTime);

      gain.gain.setValueAtTime(0.012 * volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.035);
    } catch { /* ignore */ }
  }, [getAudioContext, isMuted, volume]);

  // Check saved preference on mount
  useEffect(() => {
    const savedPref = localStorage.getItem(MUSIC_PREF_KEY);
    if (savedPref === 'true') {
      playAudio();
    }
  }, [playAudio]);

  return {
    isPlaying,
    isMuted,
    volume,
    trackSource,
    audioBlocked,
    frequencyData,
    togglePlay,
    playAudio,
    pauseAudio,
    setVolume,
    toggleMute,
    playClick,
    playHover,
    playVaultUnlock,
    playTransmissionSuccess,
    playTerminalKey,
  };
}
