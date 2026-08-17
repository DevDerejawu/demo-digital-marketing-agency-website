///<reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SANITY_PROJECT_ID: string;
  readonly VITE_SANITY_DATASET: string;
  readonly VITE_SANITY_API_VERSION: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Type declaration for content.json import
declare module '../generated/content.json' {
  import { AllContentResponse } from './types/content';
  const content: AllContentResponse;
  export default content;
}