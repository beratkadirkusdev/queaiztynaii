export type ArchetypeId = 'mio' | 'sera' | 'ren';

export interface ArchetypeConfig {
  id: ArchetypeId;
  arcColor: string;
  arcInk: string;
  pillBg: string;
  pillInk: string;
  swatchHex: string;
  accentHex: string;
  shadowTint: string;
  characterSrc: string;
  interventionScore: number;
  cadenceLabel: {
    tr: string;
    en: string;
  };
}

export const ARCHETYPES: Record<ArchetypeId, ArchetypeConfig> = {
  mio: {
    id: 'mio',
    arcColor: '#C8F53B',
    arcInk: '#132618',
    pillBg: '#C8F53B',
    pillInk: '#132618',
    swatchHex: '#25232A',
    accentHex: '#1FA96C',
    shadowTint: 'rgba(19, 38, 24, 0.24)',
    characterSrc: '/characters/mio.webp',
    interventionScore: 34,
    cadenceLabel: {
      tr: 'Sakin & Cozy',
      en: 'Calm & Cozy',
    },
  },
  sera: {
    id: 'sera',
    arcColor: '#FF4D1C',
    arcInk: '#141413',
    pillBg: '#FF4D1C',
    pillInk: '#141413',
    swatchHex: '#3B3431',
    accentHex: '#FF8A00',
    shadowTint: 'rgba(20, 12, 8, 0.30)',
    characterSrc: '/characters/sera.webp',
    interventionScore: 86,
    cadenceLabel: {
      tr: 'Net & Disiplinli',
      en: 'Sharp & Disciplined',
    },
  },
  ren: {
    id: 'ren',
    arcColor: '#FF6B9D',
    arcInk: '#220D16',
    pillBg: '#FF6B9D',
    pillInk: '#220D16',
    swatchHex: '#1F222A',
    accentHex: '#D93870',
    shadowTint: 'rgba(42, 18, 29, 0.24)',
    characterSrc: '/characters/ren.webp',
    interventionScore: 16,
    cadenceLabel: {
      tr: 'Minimal Sessiz',
      en: 'Minimal Silent',
    },
  },
};

export const ARCHETYPE_ORDER: ArchetypeId[] = ['mio', 'sera', 'ren'];
