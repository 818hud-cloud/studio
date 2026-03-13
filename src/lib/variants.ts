export interface CupVariant {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  frameCount: number;
  sequenceUrl: string; // Base URL or pattern
  accentColor: string;
}

export const VARIANTS: CupVariant[] = [
  {
    id: '01',
    name: 'MAN KUP',
    subtitle: 'Genesis',
    description: 'The very 1st Man Kup and the very first Kup of its kind. Engineering excellence meets bold design in every sip.',
    frameCount: 240,
    sequenceUrl: 'https://picsum.photos/seed/mankup1/1920/1080',
    accentColor: '#F2F2F2',
  },
  {
    id: '02',
    name: 'MAN KUP',
    subtitle: 'Lakers',
    description: 'The perfect customizable Man Kup for the Laker fan. Show your loyalty with this championship-grade vessel.',
    frameCount: 240,
    sequenceUrl: 'https://picsum.photos/seed/mankup2/1920/1080',
    accentColor: '#F2F2F2',
  },
  {
    id: '03',
    name: 'SHE KUP',
    subtitle: 'She Kup Dodgers',
    description: 'The perfect customizable Man Kup for the ladies. Combining the rugged durability of a Man Kup with elegant style.',
    frameCount: 240,
    sequenceUrl: 'https://picsum.photos/seed/mankup3/1920/1080',
    accentColor: '#F2F2F2',
  }
];
