import type { Temple } from '../types/temple';

export interface AbhishekamMedium {
  name: string;
  description: string;
}

export function getAbhishekamMediums(deityShort: string): AbhishekamMedium[] {
  return [
    {
      name: `Water Abhishekam (Hydration Ceremony) to ${deityShort}`,
      description:
        `Water symbolizes purity and helps wash away impurities. Performing water Abhishekam to ${deityShort} helps remove negative thoughts and obstacles to progress while improving clarity and focus.`,
    },
    {
      name: `Milk Abhishekam (Hydration Ceremony) to ${deityShort}`,
      description:
        `According to sacred texts, milk is nourishing and Satvik (pure), promoting longevity and harmony. Milk Abhishekam to ${deityShort} bestows a peaceful, prosperous life free of lingering distress.`,
    },
    {
      name: `Honey Abhishekam (Hydration Ceremony) to ${deityShort}`,
      description:
        `Honey is sweet nectar revered in traditional remedies. Offering honey Abhishekam to ${deityShort} helps bring relief from sorrow and restores inner strength and vitality.`,
    },
    {
      name: `Tender Coconut Water Abhishekam to ${deityShort}`,
      description:
        `Traditionally praised for its cooling and healing quality, tender coconut water Abhishekam to ${deityShort} harnesses positive energy and brings calm relief from mental fatigue.`,
    },
    {
      name: `Curd Abhishekam (Hydration Ceremony) to ${deityShort}`,
      description:
        `Curd is offered to clear impediments and support steady well-being. Performing curd Abhishekam to ${deityShort} invites blessings for overall balance and heartfelt wish fulfillment.`,
    },
    {
      name: `Rose Water Abhishekam to ${deityShort}`,
      description:
        `Rose water invites auspiciousness, prosperity, and emotional poise. It helps soften ego and tension while calming the mind and strengthening relationships.`,
    },
    {
      name: `Turmeric Abhishekam to ${deityShort}`,
      description:
        `Turmeric represents sacred auspiciousness associated with Goddess Lakshmi. Offering turmeric Abhishekam to ${deityShort} supports sound health, vitality, and good fortune.`,
    },
    {
      name: `Sandal Paste Abhishekam to ${deityShort}`,
      description:
        `Cooling sandalwood paste elevates spiritual focus and serenity. Performing sandal paste Abhishekam to ${deityShort} enhances intuition, composure, and inner potential.`,
    },
  ];
}

export function getHomaDetails(temple: Temple) {
  const short = temple.deity.replace(/^Lord\s+|^Goddess\s+/i, '').split('(')[0].trim();
  return {
    title: `${short} Homa (Fire Lab for ${short} Blessings)`,
    intro: `According to Vedic tradition, this sacred Fire Lab directly invokes the grace of ${temple.deity}. Performing ${short} Homa helps dissolve karmic imbalances, strengthen clarity, remove stubborn hurdles, and invite lasting prosperity and peace.`,
    frequencies: [
      {
        label: '1 Individual Homa',
        detail: `A single dedicated fire ceremony conducted with your name and birth star (Nakshatra) recited during the Sankalpa vow.`,
      },
      {
        label: '3 Months',
        detail: `${short} Homa is performed once every month for 3 consecutive months to sustain steady positive momentum.`,
      },
      {
        label: '6 Months',
        detail: `${short} Homa is performed once every month for 6 months for deeper karmic alignment and protection.`,
      },
      {
        label: '12 Months',
        detail: `Year-round monthly fire offerings providing continuous protective grace and spiritual support for your family.`,
      },
    ],
    benefits: [
      `Invoke the serene blessings and protection of ${temple.deity}`,
      'Dissolve recurring obstacles and karmic delays across life areas',
      'Enhance clarity, intuition, confidence, and calm decision-making',
      'Support household peace, well-being, and auspicious abundance',
      'Strengthen spiritual focus during challenging planetary transits',
    ],
    mantra:
      temple.slug === 'ketu'
        ? 'Om Stram Streem Stroum Sah Ketave Namah'
        : temple.slug === 'budhan-bhagavan-temple'
          ? 'Om Bram Breem Broum Sah Budhaya Namah'
          : temple.slug === 'lakshmi-narayan'
            ? 'Om Shreem Hreem Kleem Lakshmi Narayanaya Namah'
            : `Om ${short} Namah`,
    receiveNote:
      'You will receive sacred grey ash (vibhuti) from the Homa to place on your prayer altar and apply as blessings. Note: Prasad shipment begins after completion of the ritual service.',
  };
}

export function getPoojaDetails(temple: Temple) {
  const short = temple.deity.replace(/^Lord\s+|^Goddess\s+/i, '').split('(')[0].trim();
  return {
    title: `${short} Archana & Daily Pooja`,
    intro: `Performed inside the consecrated sanctum of ${temple.name}, daily Pooja includes sacred lamp lighting, flower archana, chanting of ${short}'s holy names, and Sankalpa recitation on your behalf.`,
    steps: [
      {
        title: 'Sankalpa Vow Recitation',
        detail: 'Trained priests pronounce your name, Nakshatra, and intention before the deity so the ritual carries your personal prayer.',
      },
      {
        title: 'Sacred Archana & Flower Offering',
        detail: 'Fresh garlands, turmeric, kumkum, and incense are offered while Vedic hymns praise the presiding deity.',
      },
      {
        title: 'Deepa Aradhana (Lamp Offering)',
        detail: 'Glowing ghee lamps and camphor are waved ceremonially in reverence, sealing the daily prayer.',
      },
      {
        title: 'Duration Continuity & Prasad',
        detail: 'Choose 7 to 365 consecutive days (or an Instant Pooja). Confirmation updates inside your AstroVed account.',
      },
    ],
  };
}
