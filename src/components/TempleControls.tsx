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
        aria-label={isAudioPlaying ? 'Mute sacred Ram chant' : 'Play sacred Ram chant'}
        title={isAudioPlaying ? 'Mute sacred Ram chant' : 'Play sacred Ram chant'}
        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632] ${
          isAudioPlaying
            ? 'border-[#F59E0B]/65 bg-[#2A0A05]/88 text-[#FDE68A] shadow-[0_4px_16px_rgba(234,88,12,0.28)]'
            : 'border-[#D4AF37]/35 bg-[#120402]/78 text-[#F7E7CE]/85 shadow-[0_2px_10px_rgba(0,0,0,0.18)] hover:border-[#F59E0B]/65 hover:text-[#FDE68A]'
        }`}
      >
        {isAudioPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>

      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen sanctuary'}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#120402]/78 text-[#F7E7CE]/85 shadow-[0_2px_10px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-all duration-200 hover:border-[#F59E0B]/65 hover:text-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
      >
        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
      </button>
    </div>
  );
};
