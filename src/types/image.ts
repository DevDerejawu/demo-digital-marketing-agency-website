export type ImageWithFallback = {
  image?: {
    _type: 'image';
    asset: { _ref: string; _type: 'reference' };
  };
  url?: string;
};