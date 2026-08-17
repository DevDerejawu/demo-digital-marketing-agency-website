import {type LocaleString } from './locale';

export type CtaBgVariant = 'primary' | 'black' | 'white' | 'danger';
export type CtaLinkType = 'internal' | 'external';

export type InternalTargetRef = {
  _type: string;
  _ref: string;
  anchorId?: string;
  slug?: { current: string };
};

export type CtaLink = {
  label: LocaleString;
  bgVariant: CtaBgVariant;
  linkType: CtaLinkType;
  internalTarget?: InternalTargetRef;
  externalUrl?: string;
};