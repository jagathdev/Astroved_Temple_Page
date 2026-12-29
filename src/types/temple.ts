import type { RitualCategory } from './product';

export type TempleTradition =
  | 'Navagraha'
  | 'Ganesha'
  | 'Shiva & Muruga'
  | 'Vishnu & Krishna'
  | 'Divine Feminine'
  | 'Siddhas & Guardians';

export interface TempleProductMapping {
  abhishekam?: readonly number[];
  homa?: readonly number[];
  pooja?: readonly number[];
  special?: readonly number[];
}

export interface TempleFaq {
  question: string;
  answer: string;
}

export interface TempleProcedureStep {
  step: string;
  title: string;
  description: string;
}

export interface TempleBenefit {
  title: string;
  description: string;
  icon: 'shield' | 'sun' | 'compass' | 'heart' | 'sparkles' | 'flame';
}

export interface Temple {
  id: number;
  slug: string;
  name: string;
  deity: string;
  tradition: TempleTradition;
  location: string;
  shortDescription: string;
  aboutDescription: string;
  imageKey: 'sanctum' | 'abhishekam' | 'homa' | 'pooja' | 'special' | 'hero';
  availableServices: RitualCategory[];
  /** Present when direct live AstroVed Product IDs are verified for this shrine */
  liveProductIds?: TempleProductMapping;
  /** Shows if this temple serves verified live catalog items directly */
  hasVerifiedDirectApi: boolean;
  featured?: boolean;
  benefits: TempleBenefit[];
  procedure: TempleProcedureStep[];
  faqs: TempleFaq[];
}
