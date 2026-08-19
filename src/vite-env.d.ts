///<reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_SITE_URL : string
  readonly VITE_GA_MEASUREMENT_ID: string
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