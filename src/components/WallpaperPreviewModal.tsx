import React, { useEffect, useState } from 'react';
import { Check, Download, Loader2, X } from 'lucide-react';
import type { WallpaperItem } from '../data/wallpapers';
import { downloadWallpaper } from '../utils/downloadWallpaper';

interface WallpaperPreviewModalProps {
  wallpaper: WallpaperItem | null;
  onClose: () => void;
}

export const WallpaperPreviewModal: React.FC<WallpaperPreviewModalProps> = ({
  wallpaper,
  onClose,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
    setDownloadState('idle');
  }, [wallpaper]);

  useEffect(() => {
    if (!wallpaper) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [wallpaper, onClose]);

  if (!wallpaper) return null;

  const handleDownload = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');
    await downloadWallpaper(wallpaper);
    setDownloadState('done');
    window.setTimeout(() => {
      setDownloadState('idle');
    }, 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${wallpaper.id} wallpaper fullscreen preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between overscroll-contain bg-[#FFFFFF]/96 p-4 backdrop-blur-md sm:p-6"
    >
      {/* Top Bar: ID, Category & Close */}
      <div className="mx-auto flex w-full max-w-6xl items-start justify-between gap-4">
        <div
          onClick={(e) => e.stopPropagation()}
          className="min-w-0"
        >
          <h2 className="font-editorial truncate text-2xl font-semibold text-[#171717] tabular-nums sm:text-3xl">
            {wallpaper.id}
          </h2>
          <p className="font-sans-ui mt-0.5 text-xs font-medium text-[#B88632] sm:text-sm">
            {wallpaper.category}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close wallpaper preview"
          title="Close (Esc)"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#EEEEEE] bg-[#FFFFFF] text-[#222222] shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-colors duration-200 hover:border-[#B88632] hover:text-[#B88632] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* High-Resolution Centered Artwork */}
      <div className="relative my-4 flex min-h-0 flex-1 items-center justify-center">
        {!imgLoaded && !imgError && (
          <div
            aria-hidden="true"
            onClick={(e) => e.stopPropagation()}
            className="flex aspect-[3/4] h-[58dvh] max-h-[68dvh] items-center justify-center overflow-hidden rounded-xl border border-[#EEEEEE] bg-[#F3F2EE] sm:h-[68dvh]"
          >
            <Loader2 className="h-7 w-7 animate-spin text-[#B88632]" />
          </div>
        )}

        {!imgError ? (
          <img
            src={wallpaper.image}
            alt={`${wallpaper.category} devotional wallpaper ${wallpaper.id}`}
            referrerPolicy="no-referrer"
            decoding="async"
            onClick={(e) => e.stopPropagation()}
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
            className={`max-h-[68dvh] w-auto max-w-full rounded-xl border border-[#EEEEEE] object-contain shadow-[0_20px_56px_rgba(0,0,0,0.12)] transition-opacity duration-300 sm:max-h-[75dvh] ${
              imgLoaded ? 'opacity-100' : 'pointer-events-none absolute opacity-0'
            }`}
          />
        ) : (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-64 w-64 flex-col items-center justify-center rounded-2xl border border-[#EEEEEE] bg-[#FAFAFA] p-6 text-center"
          >
            <span className="font-devanagari text-4xl text-[#B88632]">ॐ</span>
            <p className="font-editorial mt-3 text-lg text-[#171717]">{wallpaper.id}</p>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-center pb-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            void handleDownload();
          }}
          disabled={downloadState === 'downloading'}
          className="font-sans-ui flex min-h-[44px] w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#B88632] bg-[#B88632] px-6 py-2.5 text-sm font-medium whitespace-nowrap text-[#FFFFFF] shadow-[0_10px_28px_rgba(184,134,50,0.26)] transition-colors duration-200 hover:border-[#9E7024] hover:bg-[#9E7024] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
        >
          {downloadState === 'downloading' ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
          ) : downloadState === 'done' ? (
            <Check className="h-4 w-4 shrink-0" />
          ) : (
            <Download className="h-4 w-4 shrink-0" />
          )}
          <span>
            {downloadState === 'downloading'
              ? 'Downloading Original...'
              : downloadState === 'done'
                ? 'Downloaded'
                : 'Download Original Wallpaper'}
          </span>
        </button>
      </div>
    </div>
  );
};
