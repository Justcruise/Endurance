export type ChapterId = 'emerald' | 'lilac' | 'magenta';

export type ColorGradeId =
  | 'original'
  | 'fuchsia-pop'
  | 'golden-hour'
  | 'lilac-dream'
  | 'emerald-luxe';

export interface ColorGradePreset {
  id: ColorGradeId;
  label: string;
  filterClass: string;
  accentNote: string;
}

export interface PortraitItem {
  id: string;
  indexLabel: string;
  src: string;
  title: string;
  chapterId: ChapterId;
  chapterTitle: string;
  wardrobe: string;
  setting: string;
  poseNote: string;
  objectPosition: string;
  ambientGradient: string;
  accentHex: string;
  secondaryHex: string;
}

export interface ChapterSummary {
  id: ChapterId;
  actLabel: string;
  title: string;
  subtitle: string;
  description: string;
  accentHex: string;
  gradientClass: string;
  portraitIds: string[];
}

export const COLOR_GRADES: ColorGradePreset[] = [
  {
    id: 'original',
    label: 'True Radiance',
    filterClass: 'brightness-100 contrast-100 saturate-105',
    accentNote: 'Natural full-color studio light',
  },
  {
    id: 'fuchsia-pop',
    label: 'Fuchsia Pop',
    filterClass: 'saturate-[1.3] contrast-[1.06] brightness-[1.03]',
    accentNote: 'Bold celebration vibrancy',
  },
  {
    id: 'golden-hour',
    label: 'Golden Glow',
    filterClass: 'sepia-[.16] saturate-[1.24] brightness-[1.05] contrast-[1.04]',
    accentNote: 'Warm sunlit champagne highlights',
  },
  {
    id: 'lilac-dream',
    label: 'Lilac Dream',
    filterClass: 'hue-rotate-[-10deg] saturate-[1.18] brightness-[1.04]',
    accentNote: 'Soft orchid & violet luster',
  },
  {
    id: 'emerald-luxe',
    label: 'Emerald Luxe',
    filterClass: 'hue-rotate-[8deg] contrast-[1.08] saturate-[1.16]',
    accentNote: 'Rich jewel-toned depth',
  },
];

export const PORTRAITS: PortraitItem[] = [
  {
    id: 'portrait-1',
    indexLabel: '01',
    src: '/assets/aistudio/Thoughtful_Portrait_with_Gold_Headscarf_af95bc81.png',
    title: 'Golden Grace in White Poplin',
    chapterId: 'emerald',
    chapterTitle: 'Emerald & Gold',
    wardrobe: 'Crisp white collared shirt & gold-beaded headscarf',
    setting: 'Deep emerald velvet studio backdrop',
    poseNote: 'Serene gaze framed by softly resting hands',
    objectPosition: '50% 20%',
    ambientGradient: 'linear-gradient(135deg, rgba(16,185,129,0.52), rgba(245,158,11,0.45), rgba(88,28,135,0.55))',
    accentHex: '#FBBF24',
    secondaryHex: '#10B981',
  },
  {
    id: 'portrait-2',
    indexLabel: '02',
    src: '/assets/aistudio/Radiant_Lavender_Portrait_Against_Gold_Panels_668a0188.png',
    title: 'Joyful Stride in Lavender',
    chapterId: 'lilac',
    chapterTitle: 'Lilac & Gold Panels',
    wardrobe: 'Pleated lavender bishop-sleeve shirt dress & patterned wrap',
    setting: 'Dark architectural paneling trimmed in bright gold',
    poseNote: 'Full-length radiant smile celebrating the moment',
    objectPosition: '50% 15%',
    ambientGradient: 'linear-gradient(135deg, rgba(168,85,247,0.58), rgba(245,158,11,0.46), rgba(236,72,153,0.48))',
    accentHex: '#C084FC',
    secondaryHex: '#FBBF24',
  },
  {
    id: 'portrait-3',
    indexLabel: '03',
    src: '/assets/aistudio/Heartfelt_Glow_Portrait_d2079a3c.png',
    title: 'Heartfelt Glow',
    chapterId: 'emerald',
    chapterTitle: 'Emerald & Gold',
    wardrobe: 'White tailored collar, gold drop earrings, sparkling wrap',
    setting: 'Emerald rim-lit celebration studio',
    poseNote: 'Sending love with a bright hand-heart frame',
    objectPosition: '50% 24%',
    ambientGradient: 'linear-gradient(135deg, rgba(5,150,105,0.58), rgba(251,191,36,0.48), rgba(244,63,94,0.45))',
    accentHex: '#34D399',
    secondaryHex: '#FBBF24',
  },
  {
    id: 'portrait-4',
    indexLabel: '04',
    src: '/assets/aistudio/Radiant_Magenta_Gown_in_a_Luxe_Lobby_d9b2b8d1.png',
    title: 'Birthday Queen in Magenta Lace',
    chapterId: 'magenta',
    chapterTitle: 'Magenta & Brass',
    wardrobe: 'Sculptural sequined fuchsia lace gown with ruffled shoulders',
    setting: 'Sunlit marble lobby with fluted gold columns',
    poseNote: 'Full-length showstopper pose brimming with joy',
    objectPosition: '50% 12%',
    ambientGradient: 'linear-gradient(135deg, rgba(236,72,153,0.62), rgba(245,158,11,0.48), rgba(147,51,234,0.52))',
    accentHex: '#F472B6',
    secondaryHex: '#FBBF24',
  },
  {
    id: 'portrait-5',
    indexLabel: '05',
    src: '/assets/aistudio/Radiant_Smile_in_Fuchsia_Lace_8e61c2af.png',
    title: 'Pure Radiance in Fuchsia',
    chapterId: 'magenta',
    chapterTitle: 'Magenta & Brass',
    wardrobe: 'Beaded fuchsia corset gown with ruffled off-shoulder detailing',
    setting: 'Warm champagne marble and gleaming brass paneling',
    poseNote: 'Close-up celebration smile full of warmth and sparkle',
    objectPosition: '50% 18%',
    ambientGradient: 'linear-gradient(135deg, rgba(244,63,94,0.62), rgba(217,70,239,0.50), rgba(251,191,36,0.45))',
    accentHex: '#FB7185',
    secondaryHex: '#E879F9',
  },
  {
    id: 'portrait-6',
    indexLabel: '06',
    src: '/assets/aistudio/Elegant_Lilac_Dress_Portrait_a04f2d99.png',
    title: 'Timeless Elegance in Lilac',
    chapterId: 'lilac',
    chapterTitle: 'Lilac & Gold Panels',
    wardrobe: 'Lilac pearlescent button dress, satin wrap, gold watch',
    setting: 'Classic charcoal wainscoting lit by warm amber glow',
    poseNote: 'Poised seated portrait with effortless grace',
    objectPosition: '50% 14%',
    ambientGradient: 'linear-gradient(135deg, rgba(192,132,252,0.58), rgba(244,114,182,0.45), rgba(251,191,36,0.45))',
    accentHex: '#D8B4FE',
    secondaryHex: '#F472B6',
  },
];

export const CHAPTERS: ChapterSummary[] = [
  {
    id: 'magenta',
    actLabel: 'Look 01',
    title: 'Fuchsia & Fluted Gold',
    subtitle: 'Celebration Glamour',
    description:
      'Beaded fuchsia lace, sculpted ruffles, and an unforgettable smile—radiating pure birthday joy under warm marble light.',
    accentHex: '#F472B6',
    gradientClass: 'from-[#EC4899]/25 via-[#A855F7]/15 to-transparent',
    portraitIds: ['portrait-4', 'portrait-5'],
  },
  {
    id: 'lilac',
    actLabel: 'Look 02',
    title: 'Orchid Lilac & Gilded Trim',
    subtitle: 'Effortless Poise',
    description:
      'Flowing lavender bishop sleeves and pearl buttons paired with gold accents—graceful, bright, and timeless.',
    accentHex: '#C084FC',
    gradientClass: 'from-[#A855F7]/25 via-[#F59E0B]/15 to-transparent',
    portraitIds: ['portrait-2', 'portrait-6'],
  },
  {
    id: 'emerald',
    actLabel: 'Look 03',
    title: 'Emerald Light & Gold Thread',
    subtitle: 'Heart & Serenity',
    description:
      'Crisp white tailoring and a shimmering gold-beaded headscarf glowing against emerald shadows—intimate, expressive, and iconic.',
    accentHex: '#34D399',
    gradientClass: 'from-[#10B981]/25 via-[#FBBF24]/15 to-transparent',
    portraitIds: ['portrait-1', 'portrait-3'],
  },
];
