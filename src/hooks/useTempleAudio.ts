import { useCallback, useEffect, useRef, useState } from 'react';

const TEMPLE_SONG_URL = '/assets/aistudio/ram_64bc8697.mp3';
const TARGET_VOLUME = 0.85;
const FADE_IN_MS = 800;
const FADE_OUT_MS = 500;

export function useTempleAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, from: number, to: number, durationMs: number, onComplete?: () => void) => {
      cancelFade();
      const startTime = performance.now();
      audio.volume = from;

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * progress));

        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onComplete?.();
        }
      };

      fadeFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade],
  );

  const getOrCreateAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(TEMPLE_SONG_URL);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const startAudio = useCallback(async () => {
    const audio = getOrCreateAudio();
    cancelFade();
    const startVol = audio.paused ? 0 : audio.volume;
    audio.volume = startVol;

    try {
      await audio.play();
      setIsPlaying(true);
      fadeVolume(audio, startVol, TARGET_VOLUME, FADE_IN_MS);
    } catch {
      setIsPlaying(false);
    }
  }, [cancelFade, fadeVolume, getOrCreateAudio]);

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      setIsPlaying(false);
      return;
    }

    setIsPlaying(false);
    const currentVol = audio.volume;
    fadeVolume(audio, currentVol, 0, FADE_OUT_MS, () => {
      audio.pause();
    });
  }, [fadeVolume]);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAudio();
    } else {
      void startAudio();
    }
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      cancelFade();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, [cancelFade]);

  return { isPlaying, toggleAudio };
}
