/**
 * Avatar container styling — VISIBLE and POPPING
 * Border and ring spread outward from the avatar
 */
export const AVATAR_STYLES: Record<string, {
  border: string;
  ring: string;
  bg: string;
  textColor: string;
}> = {
  team: {
    border: 'border-4 border-primary/40',          // Thick border
    ring: 'ring-2 ring-primary/20 ring-offset-2',  // Ring spreading outward
    bg: 'bg-primary/10',
    textColor: 'text-primary',
  },
  testimonials: {
    border: 'border-4 border-green-500/40',        
    ring: 'ring-4 ring-green-500/20 ring-offset-2', 
    bg: 'bg-secondary/10',
    textColor: 'text-green-600',
  },
  blog: {
    border: 'border-2 border-cyan-500/40',         // Cyan border
    ring: 'ring-1 ring-cyan-500/20 ring-offset-1', // Cyan ring spreading outward
    bg: 'bg-cyan-500/10',
    textColor: 'text-cyan-600',
  },
};