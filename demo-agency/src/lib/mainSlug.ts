import type{ SectionValueType } from "../types/sectionDataType";
import { getLinkMetadata } from "./linkResolver";
export function mainSlug(section: SectionValueType, type: "policy"| "blog" | "pricing"):string {
  const metaLink = getLinkMetadata(section);
  if (type === 'blog'){
    if(!metaLink){
      return '/blog';
    } else {
      return metaLink.isAnchor ? metaLink.href.replace('#', '') : metaLink.href;
    }
  }else if(type === 'pricing'){
    if(!metaLink){
      return '/pricing';
    } else {
      return metaLink.isAnchor ? metaLink.href.replace('#', '') : metaLink.href;
    }
  }else {
    if(!metaLink){
      return '/policy';
    } else {
      return metaLink.isAnchor ? metaLink.href.replace('#', '') : metaLink.href;
    }
  }
}