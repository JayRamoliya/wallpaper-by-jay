import React, { useEffect, useState } from 'react';
import { Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';

interface TempleControlsProps {
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export const TempleControls: React.FC<TempleControlsProps> = ({
  isAudioPlaying,
  onToggleAudio,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside some embedded preview frames
    }
  };

  return (
    <div className="fixed top-4 right-4 z-30 flex items-center gap-2 sm:top-6 sm:right-6">
      <button
        type="button"
        onClick={onToggleAudio}
        aria-pressed={isAudioPlaying}
        aria-label={isAudioPlaying ? 'Mute temple ambiance' : 'Play temple bell and Om ambiance'}
        title={isAudioPlaying ? 'Mute temple ambiance' : 'Temple bell & Om ambiance'}
        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
          isAudioPlaying
            ? 'border-[#F59E0B]/55 bg-[#2A0A05]/80 text-[#FDE68A] shadow-[0_0_16px_rgba(234,88,12,0.3)]'
            : 'border-[#D4AF37]/20 bg-[#120402]/60 text-[#F7E7CE]/65 hover:border-[#D4AF37]/45 hover:text-[#FDE68A]'
        }`}
      >
        {isAudioPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>

      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen sanctuary'}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/20 bg-[#120402]/60 text-[#F7E7CE]/65 transition-all duration-200 hover:border-[#D4AF37]/45 hover:text-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
      >
        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
      </button>
    </div>
  );
};
