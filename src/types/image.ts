export type ImageHotspot = {
  x: number;      // 0-1
  y: number;      // 0-1
  width: number;  // 0-1
  height: number; // 0-1
};

export type ImageCrop = {
  top: number;
  bottom: number;
  left: number;
  right: number;
};

export type ImageWithFallback = {
  image?: {
    _type: 'image';
    asset: { _ref: string; _type: 'reference' };
    hotspot?: ImageHotspot; 
    crop?: ImageCrop;       
  };
  url?: string;
};