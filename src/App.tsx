import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DivineAura } from './components/DivineAura';
import { GoldenHalo } from './components/GoldenHalo';
import { HanumanPortrait } from './components/HanumanPortrait';
import { RamNaamRing } from './components/RamNaamRing';
import { SacredParticles } from './components/SacredParticles';
import { SaffronCursor } from './components/SaffronCursor';
import { ScrollIndicator } from './components/ScrollIndicator';
import { TempleControls } from './components/TempleControls';
import { WallpaperGallery } from './components/WallpaperGallery';
import { WallpaperPreviewModal } from './components/WallpaperPreviewModal';
import { heroConfig } from './data/heroConfig';
import type { WallpaperItem } from './data/wallpapers';
import { useTempleAudio } from './hooks/useTempleAudio';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function App() {
  const { isPlaying, toggleAudio } = useTempleAudio();
  const [selectedWallpaper, setSelectedWallpaper] = useState<WallpaperItem | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);
  const refreshTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#wallpapers-gallery',
          start: 'top 86%',
          once: true,
          fastScrollEnd: true,
        },
      });

      gsap.from('.footer-reveal', {
        y: 12,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 95%',
          once: true,
          fastScrollEnd: true,
        },
      });
    }, pageRef);

    return () => {
      scrollTweenRef.current?.kill();
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
      ctx.revert();
    };
  }, []);

  const handleCategoryChange = useCallback(() => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null;
      ScrollTrigger.refresh();
    }, 550);
  }, []);

  const handleClosePreview = useCallback(() => {
    setSelectedWallpaper(null);
  }, []);

  const handleExploreWallpapers = useCallback(() => {
    const galleryEl = document.getElementById('wallpapers-gallery');
    if (!galleryEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      window.scrollTo({ top: galleryEl.offsetTop, behavior: 'auto' });
      return;
    }

    scrollTweenRef.current?.kill();
    scrollTweenRef.current = gsap.to(window, {
      duration: 0.95,
      scrollTo: { y: galleryEl, autoKill: true },
      ease: 'power3.inOut',
    });
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen w-full bg-[#FFFFFF] text-[#171717]">
      {/* Lightweight devotional saffron cursor glow, trail & flag accent */}
      <SaffronCursor />

      {/* Quiet, unobtrusive temple audio & fullscreen controls */}
      <TempleControls isAudioPlaying={isPlaying} onToggleAudio={toggleAudio} />

      <main className="relative z-10 w-full">
        {/* Section 1: Full-Screen Cinematic Devotional Hero (Dark Sanctuary) */}
        <section
          aria-label="Sacred Devotional Sanctuary"
          className="hero-section relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#050101] text-[#F7E7CE]"
        >
          {/* Deep dark spiritual temple gradient canvas: obsidian, dark maroon & burnt orange */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, #3B0E05 0%, #1F0604 34%, #0E0202 64%, #050101 100%)',
            }}
          />

          {/* Subtle warm ambient temple vignette */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.72) 100%)',
            }}
          />

          {/* Floating golden dust motes & warm embers (scoped strictly to hero) */}
          <SacredParticles />

          {/* Centered Sacred Sanctuary Stage */}
          <div className="hero-sanctum-stage animate-sanctuary-enter relative z-20 flex aspect-square w-[min(86vw,68dvh,680px)] -translate-y-5 items-center justify-center sm:-translate-y-4">
            {/* Layer 1: Gentle light rays & breathing sindoor/saffron aura */}
            <DivineAura />

            {/* Layer 2: Circular antique-gold sacred halo */}
            <GoldenHalo />

            {/* Layer 3: Continuously rotating golden "श्री राम" circle */}
            <RamNaamRing repetitions={12} mantra={heroConfig.ringMantra} />

            {/* Layer 4: Configurable featured deity portrait */}
            <HanumanPortrait imageSrc={heroConfig.image} altText={heroConfig.alt} />
          </div>

          {/* Section 2: Animated Scroll Indicator */}
          <ScrollIndicator onExplore={handleExploreWallpapers} />
        </section>

        {/* Section 3: Daily Divine Wallpapers Gallery (Pure White Theme) */}
        <WallpaperGallery
          onPreview={setSelectedWallpaper}
          onCategoryChange={handleCategoryChange}
        />
      </main>

      {/* Pure White Footer with Dark Typography & Golden Attribution Link */}
      <footer className="site-footer relative z-10 border-t border-[#EEEEEE] bg-[#FFFFFF] px-4 py-10 text-center">
        <div className="footer-reveal mx-auto flex max-w-4xl flex-col items-center gap-2.5">
          <p lang="hi" className="font-devanagari text-sm text-[#171717]/80 sm:text-base">
            {heroConfig.invocation}
          </p>
          <p className="font-sans-ui text-xs tracking-[0.14em] text-[#555555]">
            Managed by{' '}
            <a
              href="https://ramoliyajay.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#B88632] underline decoration-[#B88632]/45 underline-offset-4 transition-colors duration-200 hover:text-[#9E7024] hover:decoration-[#9E7024] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
            >
              RamoliyaJay.com
            </a>
          </p>
        </div>
      </footer>

      {/* Section 6: Fullscreen High-Quality Wallpaper Preview */}
      <WallpaperPreviewModal
        wallpaper={selectedWallpaper}
        onClose={handleClosePreview}
      />
    </div>
  );
}
