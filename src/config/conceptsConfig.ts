import { GENERATED_ASSETS } from './assets';

export interface DesignConcept {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  selected: boolean;
  palette: string[];
  description: string;
  homepageTreatment: string;
  templePageTreatment: string;
  productGridTreatment: string;
  image: string;
}

export const DESIGN_CONCEPTS: DesignConcept[] = [
  {
    id: 'luxury-temple-marketplace',
    number: '01',
    title: 'Luxury Temple Marketplace',
    subtitle: 'Modern Divine Luxury (Selected Direction)',
    selected: true,
    palette: ['#FAF8F4', '#241033', '#C49743'],
    description:
      'An international boutique devotional aesthetic pairing warm sacred ivory with deep royal plum sections, hairline gold borders, Cormorant Garamond editorial typography, and live e-commerce clarity.',
    homepageTreatment:
      'Full-width twilight sunrise gopuram hero, four architectural ritual category frames, and a calm image-first 49-temple explorer with live filtering.',
    templePageTreatment:
      'Balanced split hero introducing the shrine, deity portrait framed in royal plum, followed by lazy-fetched Abhishekam, Homa, and Pooja service tabs.',
    productGridTreatment:
      'Clean alabaster and midnight-plum cards with tabular pricing, inline package durations, and a slide-over purchase drawer.',
    image: GENERATED_ASSETS.heroTempleSunrise,
  },
  {
    id: 'modern-south-indian-temple',
    number: '02',
    title: 'Modern South Indian Temple',
    subtitle: 'Dravidian Heritage & Carved Granite',
    selected: false,
    palette: ['#F6F1E7', '#4A2B1D', '#B67B2F'],
    description:
      'Draws directly from Chola and Pandya stone reliefs, warm brass deepam lighting, kolam geometric separators, and pillared corridor symmetries reimagined cleanly for modern screens.',
    homepageTreatment:
      'Stepped temple archway masthead with horizontal gopuram timeline navigation and carved-motif section dividers.',
    templePageTreatment:
      'Sanctum-inspired vertical layout leading with brass lamp ambient photography and layered heritage history.',
    productGridTreatment:
      'Warm sandstone editorial cards highlighting traditional offering materials such as milk, turmeric, and bilva leaves.',
    image: GENERATED_ASSETS.categoryAbhishekam,
  },
  {
    id: 'divine-cinematic-experience',
    number: '03',
    title: 'Divine Cinematic Experience',
    subtitle: 'Twilight Royal Plum & Sacred Flame',
    selected: false,
    palette: ['#0F0817', '#2D1645', '#DFBF7D'],
    description:
      'Immersive dark-first presentation highlighting dramatic bronze sculpture rim lighting, fire lab embers, and wide serene negative space for contemplative late-evening browsing.',
    homepageTreatment:
      'Full-bleed dark temple corridor hero with slow ambient depth transitions and golden candlelit spotlights.',
    templePageTreatment:
      'Edge-to-edge deity sanctum banner flowing into dark glass ritual tabs and soft-lit offering descriptions.',
    productGridTreatment:
      'Low-contrast aubergine cards with crisp champagne-gold price numerals and restrained hover luminance.',
    image: GENERATED_ASSETS.categoryHoma,
  },
  {
    id: 'modern-spiritual-lifestyle',
    number: '04',
    title: 'Modern Spiritual Lifestyle',
    subtitle: 'Editorial Serenity & Young-Devotee Focus',
    selected: false,
    palette: ['#FBF9F6', '#3A3242', '#A8824B'],
    description:
      'Magazine-calm editorial pacing with abundant daylight photography, plain-English ritual explainers, and friendly mobile-first thumb navigation suited to younger families.',
    homepageTreatment:
      'Bright editorial morning-ritual lead with approachable four-step guide and curated weekly shrine picks.',
    templePageTreatment:
      'Story-driven journal view combining deity symbolism, FAQ accordions, and concise step-by-step ritual timelines.',
    productGridTreatment:
      'Airy 3-column lifestyle tiles with single-line duration pickers and instant Sankalpa personalization notes.',
    image: GENERATED_ASSETS.categoryPooja,
  },
  {
    id: 'premium-ritual-store',
    number: '05',
    title: 'Premium Ritual Store',
    subtitle: 'High-Velocity Discovery & Filter Catalog',
    selected: false,
    palette: ['#FFFFFF', '#1F1B24', '#8F6B2E'],
    description:
      'Streamlined direct-to-devotee storefront built for fast comparison of Abhishekam offering types, Homa frequencies, and Pooja durations across currencies.',
    homepageTreatment:
      'Compact architectural hero flowing immediately into faceted ritual search, currency switching, and quick-add listings.',
    templePageTreatment:
      'Contiguous left-gallery, right-configurator product view with instant multi-tier variation pricing tables.',
    productGridTreatment:
      'Precision retail matrix displaying list price savings, duration selectors, and one-tap cart confirmation.',
    image: GENERATED_ASSETS.categorySpecial,
  },
];
