import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'KikPin – Free Pinterest Downloader & Creator Tools',
    short_name: 'KikPin',
    description: 'Download Pinterest videos, Reels, photos, thumbnails, and GIFs in original HD MP4 with no watermark or login—plus 9 free browser-side creator tools.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#0B0B0E',
    theme_color: '#E60023',
    categories: ['utilities', 'photo', 'productivity'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
