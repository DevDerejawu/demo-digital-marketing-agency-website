import type { ImageWithFallback } from "../types/image";
interface ImageOptions {
  width: number;
  height?: number;
  quality?: number;
}

export function getImageUrl(image: ImageWithFallback, options: ImageOptions): string | null {
  if (!image) return null;

  // External URL — ignore width/quality since we can't control it
  if (image.url) return image.url;

  // Sanity upload → Cloudflare CDN
  if (image.image?.asset?._ref) {
    const ref = image.image.asset._ref;
    const params = new URLSearchParams();

    // Width is required
    params.set('w', String(options.width));

    if (options.height) params.set('h', String(options.height));
    if (options.quality) params.set('q', String(options.quality));

    // Always add auto=format for optimization
    params.set('auto', 'format');

    return `/images/${ref}?${params.toString()}`;
  }

  return null;
}