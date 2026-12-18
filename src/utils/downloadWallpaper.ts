import type { WallpaperItem } from '../data/wallpapers';

function getFileExtension(imagePath: string): string {
  const cleanPath = imagePath.split('?')[0].split('#')[0];
  const lastDot = cleanPath.lastIndexOf('.');
  if (lastDot === -1) return '.jpg';
  const ext = cleanPath.slice(lastDot).toLowerCase();
  return ext.length <= 5 ? ext : '.jpg';
}

function buildDownloadFilename(wallpaper: WallpaperItem): string {
  const safeTitle = wallpaper.title
    .trim()
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
  const ext = getFileExtension(wallpaper.image);
  return safeTitle ? `${wallpaper.id}-${safeTitle}${ext}` : `${wallpaper.id}${ext}`;
}

export async function downloadWallpaper(wallpaper: WallpaperItem): Promise<void> {
  const filename = buildDownloadFilename(wallpaper);

  try {
    const response = await fetch(wallpaper.image);
    if (!response.ok) {
      throw new Error(`Failed to fetch wallpaper: ${response.status}`);
    }

    const blob = await response.blob();
    const objectUrl = window.URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      window.URL.revokeObjectURL(objectUrl);
    }, 1000);
  } catch {
    const anchor = document.createElement('a');
    anchor.href = wallpaper.image;
    anchor.download = filename;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }
}
