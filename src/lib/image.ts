import type { ImageWithFallback } from '../types/image';

// Helper to generate hotspot hash (same as download script)
function getHotspotHash(hotspot: any): string {
  if (!hotspot) return '';
  const x = Math.round(hotspot.x * 100);
  const y = Math.round(hotspot.y * 100);
  const w = Math.round(hotspot.width * 100);
  const h = Math.round(hotspot.height * 100);
  return `-h${x}${y}${w}${h}`;
}

export function getImageUrl(image: ImageWithFallback): string | null {
  if (!image) return null;
  if (image.url) return image.url;

  if (image.image?.asset?._ref) {
    const ref = image.image.asset._ref;
    const hotspot = image.image?.hotspot;

    const hotspotHash = getHotspotHash(hotspot);
    return `/images/${ref}${hotspotHash}.webp`;
  }

  return null;
}