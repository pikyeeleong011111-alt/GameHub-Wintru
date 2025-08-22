import type { LucideIcon } from 'lucide-react';
import { Rocket, Swords, Puzzle, BrainCircuit, Users, Ghost } from 'lucide-react';

export type Game = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  genre: 'Action' | 'RPG' | 'Puzzle' | 'Strategy' | 'Co-op' | 'Horror';
  rating: number;
  releaseDate: string;
  developer: string;
  coverImage: string;
  galleryImages: string[];
  featured?: boolean;
};

export const GENRE_ICONS: Record<Game['genre'], LucideIcon> = {
  Action: Rocket,
  RPG: Swords,
  Puzzle: Puzzle,
  Strategy: BrainCircuit,
  'Co-op': Users,
  Horror: Ghost,
};

export const GAMES: Game[] = [
  {
    id: 'cosmic-odyssey',
    title: 'Cosmic Odyssey',
    description: 'Explore a vast, procedurally generated universe.',
    longDescription: 'Cosmic Odyssey is a space exploration RPG where you captain your own starship. Navigate through asteroid fields, trade with alien species, and uncover the secrets of a long-lost civilization. With a dynamic galaxy that changes with every playthrough, no two journeys are the same.',
    genre: 'RPG',
    rating: 4.8,
    releaseDate: '2023-10-26',
    developer: 'Galaxy Interactive',
    coverImage: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755833452/raw_ffeor4.png',
    galleryImages: ['https://res.cloudinary.com/ddoewyjwc/image/upload/v1755835692/VPower-1_resized-768x432.png_vze4gk.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836249/Vpower777_3_j9coct.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836489/vpower-1024x1024_dcayhh.jpg'],
    featured: true,
  },
  {
    id: 'cyber-surge',
    title: 'Cyber Surge',
    description: 'A high-octane, cyberpunk-themed action shooter.',
    longDescription: 'In the neon-drenched streets of Neo-Kyoto, you are the resistance. Cyber Surge combines fast-paced gunplay with acrobatic movement. Customize your cybernetic enhancements and take down the corporate overlords in this thrilling single-player campaign.',
    genre: 'Action',
    rating: 4.5,
    releaseDate: '2023-05-15',
    developer: 'Neon Blade Studios',
    coverImage: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755833565/raw_bht3nb.png',
    galleryImages: ['https://res.cloudinary.com/ddoewyjwc/image/upload/v1755835692/VPower-1_resized-768x432.png_vze4gk.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836249/Vpower777_3_j9coct.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836489/vpower-1024x1024_dcayhh.jpg'],
    featured: true,
  },
  {
    id: 'echoes-of-time',
    title: 'Echoes of Time',
    description: 'Solve intricate puzzles by manipulating time itself.',
    longDescription: 'As a guardian of the time stream, you must correct anomalies by solving paradoxes. Echoes of Time is a first-person puzzle game where you can rewind, fast-forward, and create time loops to overcome challenges and restore balance to history.',
    genre: 'Puzzle',
    rating: 4.9,
    releaseDate: '2024-01-20',
    developer: 'Temporal Mechanics',
    coverImage: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755833704/raw_pxdyjm.png',
    galleryImages: ['https://res.cloudinary.com/ddoewyjwc/image/upload/v1755835692/VPower-1_resized-768x432.png_vze4gk.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836249/Vpower777_3_j9coct.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836489/vpower-1024x1024_dcayhh.jpg'],
    featured: true,
  },
  {
    id: 'kingdoms-ascendant',
    title: 'Kingdoms Ascendant',
    description: 'Lead your faction to victory in this grand strategy game.',
    longDescription: 'Choose a civilization and guide it from a humble settlement to a sprawling empire. Kingdoms Ascendant features deep strategic gameplay, complex diplomacy, and epic real-time battles. Will you conquer through might, wealth, or cultural influence?',
    genre: 'Strategy',
    rating: 4.6,
    releaseDate: '2022-11-08',
    developer: 'Conquest Creations',
    coverImage: 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755833833/raw_jjt8wv.png',
    galleryImages: ['https://res.cloudinary.com/ddoewyjwc/image/upload/v1755835692/VPower-1_resized-768x432.png_vze4gk.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836249/Vpower777_3_j9coct.webp', 'https://res.cloudinary.com/ddoewyjwc/image/upload/v1755836489/vpower-1024x1024_dcayhh.jpg'],
  },
  {
    id: 'the-weavers-curse',
    title: 'The Weaver\'s Curse',
    description: 'A dark fantasy RPG with a rich, branching narrative.',
    longDescription: 'The world of Eldoria is shrouded in a magical blight known as the Weaver\'s Curse. As a hero with a mysterious past, your choices will shape the fate of the kingdom. Features tactical turn-based combat and deep character customization.',
    genre: 'RPG',
    rating: 4.7,
    releaseDate: '2023-08-30',
    developer: 'Mythos Games',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
  },
  {
    id: 'project-overdrive',
    title: 'Project: Overdrive',
    description: 'Adrenaline-fueled futuristic racing action.',
    longDescription: 'Pilot anti-gravity vehicles through treacherous tracks at supersonic speeds. Project: Overdrive is all about skill-based racing, aggressive takedowns, and vehicle customization. Compete in the global league and become the ultimate champion.',
    genre: 'Action',
    rating: 4.4,
    releaseDate: '2024-02-12',
    developer: 'Velocity Works',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
  },
  {
    id: 'chroma-shift',
    title: 'Chroma Shift',
    description: 'A mind-bending puzzle game based on color theory.',
    longDescription: 'Navigate through minimalist landscapes by shifting colors to alter the world around you. Chroma Shift challenges your perception and problem-solving skills with its elegant mechanics and soothing aesthetic.',
    genre: 'Puzzle',
    rating: 4.8,
    releaseDate: '2023-03-22',
    developer: 'Studio Hue',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
  },
  {
    id: 'galactic-command',
    title: 'Galactic Command',
    description: 'Command a fleet of warships in large-scale space battles.',
    longDescription: 'A real-time strategy game set in the depths of space. Harvest resources, research advanced technologies, and design your own ships to outmaneuver and outgun your opponents in a persistent online war.',
    genre: 'Strategy',
    rating: 4.5,
    releaseDate: '2023-09-05',
    developer: 'Stellar Dynamics',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
  },
  {
    id: 'forge-and-fire',
    title: 'Forge & Fire',
    description: 'A cooperative crafting and survival adventure.',
    longDescription: 'Work together with friends to build a thriving settlement in a hostile world. Gather resources, defend against mythical creatures, and craft powerful gear. Forge & Fire is a game about community, creativity, and survival.',
    genre: 'Co-op',
    rating: 4.6,
    releaseDate: '2023-11-01',
    developer: 'Anvil Interactive',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
    featured: true,
  },
  {
    id: 'the-silent-manor',
    title: 'The Silent Manor',
    description: 'A psychological horror experience where silence is key.',
    longDescription: 'Trapped in a decaying manor, you are hunted by a sound-sensitive entity. The Silent Manor uses your microphone to detect noise, creating a terrifying and immersive experience where every creak of the floorboards could be your last.',
    genre: 'Horror',
    rating: 4.9,
    releaseDate: '2024-03-18',
    developer: 'Whisperwind Games',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
  },
  {
    id: 'valor-and-vim',
    title: 'Valor and Vim',
    description: 'A charming co-op adventure to save the enchanted forest.',
    longDescription: 'Team up with a friend in this whimsical action-adventure. One player controls Valor, the brave knight, while the other plays Vim, the clever mage. Combine your abilities to solve puzzles, defeat goofy monsters, and restore magic to the land.',
    genre: 'Co-op',
    rating: 4.7,
    releaseDate: '2023-07-14',
    developer: 'GlimmerGrove',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
  },
  {
    id: 'spectral-shadows',
    title: 'Spectral Shadows',
    description: 'Investigate a haunted asylum with a team of ghost hunters.',
    longDescription: 'In this cooperative horror game, you and up to three friends use paranormal investigation equipment to gather evidence of the supernatural. But be warned, the longer you stay, the more aggressive the spirits become.',
    genre: 'Horror',
    rating: 4.5,
    releaseDate: '2022-10-31',
    developer: 'Ecto-Interactive',
    coverImage: 'https://placehold.co/600x800.png',
    galleryImages: ['https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png', 'https://placehold.co/1920x1080.png'],
  }
];
