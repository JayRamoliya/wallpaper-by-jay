import { useCallback, useEffect, useRef, useState } from 'react';

interface AudioNodes {
  ctx: AudioContext;
  masterGain: GainNode;
  oscillators: OscillatorNode[];
}

export function useTempleAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const nodesRef = useRef<AudioNodes | null>(null);

  const playTempleBell = useCallback((ctx: AudioContext, destination: AudioNode) => {
    const now = ctx.currentTime;
    const bellPartials = [
      { freq: 523.25, gain: 0.11, decay: 3.4 },
      { freq: 1046.5, gain: 0.055, decay: 2.6 },
      { freq: 1567.98, gain: 0.03, decay: 1.9 },
      { freq: 2093.0, gain: 0.015, decay: 1.3 },
    ];

    bellPartials.forEach(({ freq, gain, decay }) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(gain, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(env);
      env.connect(destination);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });
  }, []);

  const startAudio = useCallback(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 1.8);
    masterGain.connect(ctx.destination);

    // Warm low-pass filter for meditative tanpura/om resonance
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, ctx.currentTime);
    filter.Q.setValueAtTime(1.2, ctx.currentTime);
    filter.connect(masterGain);

    // Sa (C3), Pa (G3), Sa (C4) gentle harmonic drone
    const droneFrequencies = [
      { freq: 130.81, type: 'sine' as OscillatorType, level: 0.42 },
      { freq: 130.98, type: 'triangle' as OscillatorType, level: 0.14 },
      { freq: 196.0, type: 'sine' as OscillatorType, level: 0.24 },
      { freq: 261.63, type: 'sine' as OscillatorType, level: 0.14 },
    ];

    const oscillators = droneFrequencies.map(({ freq, type, level }) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      oscGain.gain.setValueAtTime(level, ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      return osc;
    });

    playTempleBell(ctx, ctx.destination);
    nodesRef.current = { ctx, masterGain, oscillators };
    setIsPlaying(true);
  }, [playTempleBell]);

  const stopAudio = useCallback(() => {
    const nodes = nodesRef.current;
    if (!nodes) return;

    const { ctx, masterGain, oscillators } = nodes;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    window.setTimeout(() => {
      oscillators.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // Ignore already stopped oscillators
        }
      });
      ctx.close().catch(() => {});
    }, 650);

    nodesRef.current = null;
    setIsPlaying(false);
  }, []);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      if (nodesRef.current) {
        nodesRef.current.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // Ignore cleanup error
          }
        });
        nodesRef.current.ctx.close().catch(() => {});
      }
    };
  }, []);

  return { isPlaying, toggleAudio };
}
