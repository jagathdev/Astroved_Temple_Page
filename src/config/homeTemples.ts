import type { AssetKey } from './assets';
import { getAstroVedTempleImage, getTempleArtwork } from './assets';

/**
 * Clean, API-ready data contract for the Homepage featured temples grid.
 * When connecting a live backend listing endpoint, replace the return inside
 * `fetchHomeTemples()` with your API response mapped to this shape.
 */
export interface HomeTempleItem {
  id: number;
  slug: string;
  name: string;
  deity: string;
  imageUrl: string;
  fallbackImage: string;
  subtitle?: string;
}

export const HOME_TEMPLES: HomeTempleItem[] = (
  [
    { id: 2110, slug: 'ketu', name: 'Ketu Bhagavan Temple', deity: 'Lord Ketu', imageKey: 'sanctum' },
    { id: 2111, slug: 'lakshmi-narayan', name: 'Lakshmi Narayana Temple', deity: 'Lord Lakshmi Narayana', imageKey: 'pooja' },
    { id: 2112, slug: 'budhan-bhagavan-temple', name: 'Budhan Bhagavan Temple', deity: 'Lord Mercury (Budha)', imageKey: 'sanctum' },
    { id: 2113, slug: 'rahu-bhagavan-temple', name: 'Rahu Bhagavan Temple', deity: 'Lord Rahu', imageKey: 'sanctum' },
    { id: 2114, slug: 'guru-bhagavan-temple', name: 'Guru Bhagavan Temple', deity: 'Lord Jupiter (Guru)', imageKey: 'sanctum' },
    { id: 2115, slug: 'chevvai-bhagavan-temple', name: 'Chevvai Bhagavan Temple', deity: 'Lord Mars (Mangal)', imageKey: 'homa' },
    { id: 2116, slug: 'sukra-bhagavan-temple', name: 'Shukra Bhagavan Temple', deity: 'Lord Venus (Shukra)', imageKey: 'pooja' },
    { id: 2117, slug: 'chandra-bhagavan-temple', name: 'Chandra Bhagavan Temple', deity: 'Lord Moon (Chandra)', imageKey: 'abhishekam' },
    { id: 2118, slug: 'shani-bhagavan-temple', name: 'Shani Bhagavan Temple', deity: 'Lord Saturn (Shani)', imageKey: 'sanctum' },
    { id: 2119, slug: 'surya-bhagavan-temple', name: 'Surya Bhagavan Temple', deity: 'Lord Sun (Surya)', imageKey: 'homa' },
  ] as Array<{ id: number; slug: string; name: string; deity: string; imageKey: AssetKey }>
).map((t) => ({
  id: t.id,
  slug: t.slug,
  name: t.name,
  deity: t.deity,
  imageUrl: getAstroVedTempleImage(t.slug) || getTempleArtwork(t.slug, t.imageKey),
  fallbackImage: getTempleArtwork(t.slug, t.imageKey),
  subtitle: 'AstroVed Temple Service',
}));

/**
 * Drop-in async fetcher for the homepage temple cards.
 * Currently resolves `HOME_TEMPLES` (10 curated temples).
 * Pass an API URL later to hydrate dynamically without changing HomePage markup.
 */
export async function fetchHomeTemples(apiUrl?: string): Promise<HomeTempleItem[]> {
  if (apiUrl) {
    const res = await fetch(apiUrl, { headers: { Accept: 'application/json' } });
    if (!res.ok) {
      throw new Error(`Failed to fetch temples (${res.status})`);
    }
    const payload = (await res.json()) as HomeTempleItem[];
    return Array.isArray(payload) ? payload.slice(0, 10) : HOME_TEMPLES;
  }
  return HOME_TEMPLES;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  detail: string;
  stat: string;
  icon: 'legacy' | 'millions' | 'priests' | 'rating' | 'privacy';
}

export const WHY_CHOOSE_ASTROVED: WhyChooseItem[] = [
  {
    id: 'legacy',
    stat: '25+ Yrs',
    title: 'Legacy of 25 Years',
    detail: 'Serving global devotees with authentic Vedic temple traditions since 2000.',
    icon: 'legacy',
  },
  {
    id: 'millions',
    stat: '10M+',
    title: 'Trusted by Millions',
    detail: 'Beloved by families and seekers across more than 120 countries worldwide.',
    icon: 'millions',
  },
  {
    id: 'priests',
    stat: 'Agama',
    title: 'Expert Vedic Priests',
    detail: 'Experienced temple priests trained in sacred Agamic chanting and rituals.',
    icon: 'priests',
  },
  {
    id: 'rating',
    stat: '4.8 / 5',
    title: '4.8/5 Global Rating',
    detail: 'Consistently appreciated for devotion, timeliness, and heartfelt care.',
    icon: 'rating',
  },
  {
    id: 'privacy',
    stat: '100%',
    title: '100% Data Privacy',
    detail: 'Your Sankalpa details and personal information remain strictly confidential.',
    icon: 'privacy',
  },
];

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    question: 'How do temple services work if I cannot visit in person?',
    answer:
      'Trained Vedic priests perform your chosen Abhishekam, Homa, or Pooja right at the temple shrine on your behalf, reciting your name and birth star (Nakshatra) during the Sankalpa prayer.',
  },
  {
    question: 'What rituals are available inside each temple page?',
    answer:
      'Every temple offers authentic Pooja (Archana), Abhishekam (sacred hydration ceremonies), and Homa (sacred fire labs) with flexible durations from single-day to 365-day offerings and live pricing.',
  },
  {
    question: 'Can I book a ritual for my family or someone living abroad?',
    answer:
      'Yes. You can include family members in your Sankalpa regardless of where they live, and choose your preferred currency directly inside the temple details page.',
  },
  {
    question: 'Is my personal and Sankalpa information kept private?',
    answer:
      'Absolutely. We uphold 100% data privacy—your name, birth star, and contact details are used solely to conduct your ritual and send updates.',
  },
  {
    question: 'How can I browse all 49 sacred temples?',
    answer:
      'Tap the Explore All Temples button in the hero or below the featured shrines to expand all 49 temples right on this page, or type any deity or temple name in the search box.',
  },
];
