import React from 'react';
import { DivineAura } from './components/DivineAura';
import { GoldenHalo } from './components/GoldenHalo';
import { HanumanPortrait } from './components/HanumanPortrait';
import { RamNaamRing } from './components/RamNaamRing';
import { SacredParticles } from './components/SacredParticles';
import { TempleControls } from './components/TempleControls';
import { useTempleAudio } from './hooks/useTempleAudio';

export default function App() {
  const { isPlaying, toggleAudio } = useTempleAudio();

  return (
    <main className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#050101]">
      {/* Deep dark spiritual temple gradient canvas: obsidian, dark maroon & burnt orange */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, #3B0E05 0%, #1F0604 34%, #0E0202 64%, #050101 100%)',
        }}
      />

      {/* Subtle warm ambient temple vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.72) 100%)',
        }}
      />

      {/* Floating golden dust motes & warm embers */}
      <SacredParticles />

      {/* Quiet, unobtrusive temple audio & fullscreen controls */}
      <TempleControls isAudioPlaying={isPlaying} onToggleAudio={toggleAudio} />

      {/* Centered Sacred Sanctuary Stage */}
      <section
        aria-label="Lord Hanuman Sanctum"
        className="animate-sanctuary-enter relative z-10 flex aspect-square w-[min(88vw,78dvh,720px)] items-center justify-center"
      >
        {/* Layer 1: Gentle light rays & breathing sindoor/saffron aura */}
        <DivineAura />

        {/* Layer 2: Circular antique-gold sacred halo */}
        <GoldenHalo />

        {/* Layer 3: Continuously rotating golden "श्री राम" circle */}
        <RamNaamRing repetitions={12} />

        {/* Layer 4: Lord Hanuman centerpiece portrait */}
        <HanumanPortrait />
      </section>

      {/* Subtle devotional closing invocation at bottom */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex justify-center px-4 sm:bottom-7">
        <p
          className="font-devanagari text-center text-sm tracking-[0.14em] text-[#FDE68A]/75 sm:text-base"
          style={{
            textShadow: '0 0 14px rgba(234, 88, 12, 0.45)',
          }}
        >
          ॥ जय श्री राम ॥
        </p>
      </footer>
    </main>
  );
}
