import type { AllContentResponse } from "./content";
export type SectionKeysType = keyof Omit<AllContentResponse, 'siteSettings' | 'hero'| 'formDestination'>

 export type SectionValueType = AllContentResponse[SectionKeysType];