export interface CupVariant {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  frameCount: number;
  sequencePattern?: string;
  backgroundImage: string;
  accentColor: string;
}

export const VARIANTS: CupVariant[] = [
  {
    id: '01',
    name: 'MAN KUP',
    subtitle: 'Genesis',
    description: 'The very 1st Man Kup and the very first Kup of its kind. Engineering excellence meets bold design in every sip.',
    backgroundImage: 'https://i.ibb.co/67JNYcw4/hf-20260311-215739-353ce396-725a-4b43-a727-479048c7009c-ezgif-com-video-to-webp-converter-1.webp', 
    frameCount: 24,
    accentColor: '#F2F2F2',
  },
  {
    id: '02',
    name: 'MAN KUP',
    subtitle: 'Lakers',
    description: 'The perfect customizable Man Kup for the Laker fan. Show your loyalty with this championship-grade vessel.',
    backgroundImage: 'https://i.ibb.co/CKFzW6GF/hf-20260312-001949-e19d1023-ec73-4aa9-b5c2-471a9ea53ce8-ezgif-com-video-to-webp-converter.webp',
    frameCount: 24,
    accentColor: '#F2F2F2',
  },
  {
    id: '03',
    name: 'SHE KUP',
    subtitle: 'She Kup Dodgers',
    description: 'The perfect customizable Man Kup for the ladies. Combining the rugged durability of a Man Kup with elegant style.',
    backgroundImage: 'https://i.ibb.co/PsYBkf5z/hf-20260312-124632-d8e52c79-fce0-43c7-9d12-2c8f309b6182-ezgif-com-video-to-webp-converter-2.webp',
    frameCount: 24,
    accentColor: '#F2F2F2',
  }
];
