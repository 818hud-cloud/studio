export interface CupVariant {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  frameCount: number;
  sequencePattern: string; // Pattern like 'https://example.com/frame_'
  accentColor: string;
}

export const VARIANTS: CupVariant[] = [
  {
    id: '01',
    name: 'MAN KUP',
    subtitle: 'Genesis',
    description: 'The very 1st Man Kup and the very first Kup of its kind. Engineering excellence meets bold design in every sip.',
    frameCount: 120,
    sequencePattern: 'https://picsum.photos/seed/mankup-genesis-',
    accentColor: '#F2F2F2',
  },
  {
    id: '02',
    name: 'MAN KUP',
    subtitle: 'Lakers',
    description: 'The perfect customizable Man Kup for the Laker fan. Show your loyalty with this championship-grade vessel.',
    frameCount: 120,
    sequencePattern: 'https://picsum.photos/seed/mankup-lakers-',
    accentColor: '#F2F2F2',
  },
  {
    id: '03',
    name: 'SHE KUP',
    subtitle: 'She Kup Dodgers',
    description: 'The perfect customizable Man Kup for the ladies. Combining the rugged durability of a Man Kup with elegant style.',
    frameCount: 120,
    sequencePattern: 'https://picsum.photos/seed/shekup-dodgers-',
    accentColor: '#F2F2F2',
  }
];
