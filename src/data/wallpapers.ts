export const WALLPAPER_CATEGORIES = [
  'All Wallpapers',
  'Ram',
  'Hanuman',
  'Krishna',
  'Shiv',
  'Ganesh',
  'Durga',
  'Other',
] as const;

export type WallpaperCategory = Exclude<(typeof WALLPAPER_CATEGORIES)[number], 'All Wallpapers'>;
export type WallpaperFilterCategory = (typeof WALLPAPER_CATEGORIES)[number];

export interface WallpaperItem {
  id: string;
  title: string;
  category: WallpaperCategory;
  /** Original full-resolution image path used in fullscreen preview and downloads */
  image: string;
  /** Optional compressed/resized thumbnail path for gallery cards (falls back to `image`) */
  thumbnail?: string;
  /** ISO date string in YYYY-MM-DD format (used to sort newest first) */
  date: string;
}

/**
 * Manual Daily Wallpaper Registry
 *
 * How to add a new daily wallpaper:
 * 1. Place your high-resolution image inside `public/wallpapers/` (e.g. `public/wallpapers/ram-001.jpg`).
 * 2. Add a new entry object below with `id`, `title`, `category`, `image` ("/wallpapers/..."), and `date` ("YYYY-MM-DD").
 * 3. Wallpapers are automatically sorted newest first by `date`.
 */
export const wallpapers: WallpaperItem[] = [
  {
    id: 'RJ001',
    title: 'Divine Hanuman',
    category: 'Hanuman',
    image: '/wallpapers/1.jpg',
    date: '2026-12-17',
  },
  {
    id: 'RJ001',
    title: 'Divine Hanuman',
    category: 'Hanuman',
    image: '/wallpapers/2.jpg',
    date: '2026-12-17',
  },
  {
    id: 'RJ001',
    title: 'Divine Hanuman',
    category: 'Hanuman',
    image: '/wallpapers/3.jpg',
    date: '2026-12-17',
  },
  {
    id: 'RJ001',
    title: 'Divine Hanuman',
    category: 'Hanuman',
    image: '/wallpapers/4.jpg',
    date: '2026-12-17',
  },
];

export function getSortedWallpapers(items: WallpaperItem[] = wallpapers): WallpaperItem[] {
  return [...items].sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) return dateCompare;
    return b.id.localeCompare(a.id);
  });
}

export function formatWallpaperDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateStr;
  }
  const [year, month, day] = parts;
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
}
