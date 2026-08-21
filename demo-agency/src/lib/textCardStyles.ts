/**
 * Text-only card styles — VISIBLE and POPPING
 */
export const TEXT_CARD_STYLES: Record<'team' | 'testimonials' | 'blog' | 'pricing', {
  border: string;
  cardBg: string;
  titleColor: string;
}> = {
  team: {
    border: 'border-2 border-primary/30',      
    cardBg: 'bg-primary/10',                  
    titleColor: 'text-primary',
  },
  testimonials: {
    border: 'border-2 border-green-500/30',    
    cardBg: 'bg-green-500/10',               
    titleColor: 'text-green-600',
  },
  blog: {
    border: 'border-2 border-cyan-500/30',     
    cardBg: 'bg-cyan-500/10',                  
    titleColor: 'text-cyan-600',
  },
  pricing: {
    border: 'border-2 border-yellow-500/30',  
    cardBg: 'bg-yellow-500/10',               
    titleColor: 'text-yellow-600',
  },
};