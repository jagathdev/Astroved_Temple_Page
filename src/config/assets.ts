import { ASTROVED_TEMPLE_IMAGES } from './astrovedImages';
import heroSanctumCorridorImg from '../assets/images/hero_sanctum_corridor_1798540665408.jpg';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export function withBase(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const clean = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${BASE}${clean}`;
}

export const GENERATED_ASSETS = {
  heroTempleSunrise: withBase('/src/assets/images/hero_temple_sunrise_1798459034054.jpg'),
  heroSanctumCorridor: heroSanctumCorridorImg,
  categoryAbhishekam: withBase('/src/assets/images/category_abhishekam_1798459034359.jpg'),
  categoryHoma: withBase('/src/assets/images/category_homa_1798459034708.jpg'),
  categoryPooja: withBase('/src/assets/images/category_pooja_1798459036455.jpg'),
  categorySpecial: withBase('/src/assets/images/category_special_1798459036463.jpg'),
  deityTempleSanctum: withBase('/src/assets/images/deity_temple_sanctum_1798459036175.jpg'),
} as const;

export const PILLAR_ASSETS = {
  leftGold: withBase('/assets/pillars/pillar_left_gold.jpg'),
  rightGold: withBase('/assets/pillars/pillar_right_gold.jpg'),
  leftTall: withBase('/assets/pillars/pillar_left_tall.jpg'),
  rightTall: withBase('/assets/pillars/pillar_right_tall.jpg'),
  brassBell3d: withBase('/assets/pillars/brass_temple_bell_3d.png'),
  bhairavaHeroArch: withBase('/assets/pillars/bhairava_hero_arch.jpg'),
  aboutTempleGopuram: withBase('/assets/pillars/about_temple_gopuram.jpg'),
  ritualProcedurePhoto: withBase('/assets/pillars/ritual_procedure_photo.jpg'),
  sunsetTempleBanner: withBase('/assets/pillars/sunset_temple_banner.jpg'),
} as const;

export const TEMPLE_ART = {
  heroCholaTempleHd: withBase('/assets/aistudio/image_a75226f3.png'),
  heroCholaPalms: withBase('/assets/aistudio/image_2fba3f7c.png'),
  heroGopuramDeity: withBase('/assets/temple-art/hero_gopuram_deity.jpg'),
  ketuArchDeity: withBase('/assets/temple-art/ketu_arch_deity.jpg'),
  ketuMeditation: withBase('/assets/temple-art/ketu_meditation.jpg'),
  svcAbhishekam: withBase('/assets/temple-art/svc_abhishekam.jpg'),
  svcHoma: withBase('/assets/temple-art/svc_homa.jpg'),
  svcPooja: withBase('/assets/temple-art/svc_pooja.jpg'),
  svcSpecial: withBase('/assets/temple-art/svc_special.jpg'),
  venkateswara: withBase('/assets/temple-art/deity_venkateswara.jpg'),
  lakshmi: withBase('/assets/temple-art/deity_lakshmi.jpg'),
  ganapathi: withBase('/assets/temple-art/deity_ganapathi.jpg'),
  shiva: withBase('/assets/temple-art/deity_shiva.jpg'),
  muruga: withBase('/assets/temple-art/deity_muruga.jpg'),
  navagraha: withBase('/assets/temple-art/deity_navagraha.jpg'),
  durga: withBase('/assets/temple-art/deity_durga.jpg'),
  shani: withBase('/assets/temple-art/deity_shani.jpg'),
  ayyappa: withBase('/assets/temple-art/deity_ayyappa.jpg'),
  bhairava: withBase('/assets/temple-art/deity_bhairava.jpg'),
  archTirupati: withBase('/assets/temple-art/arch_tirupati.jpg'),
  archLakshmi: withBase('/assets/temple-art/arch_lakshmi.jpg'),
  archGanapathi: withBase('/assets/temple-art/arch_ganapathi.jpg'),
  archShiva: withBase('/assets/temple-art/arch_shiva.jpg'),
  archMuruga: withBase('/assets/temple-art/arch_muruga.jpg'),
} as const;

export type AssetKey = 'hero' | 'abhishekam' | 'homa' | 'pooja' | 'special' | 'sanctum';

export const ASSET_BY_KEY: Record<AssetKey, string> = {
  hero: GENERATED_ASSETS.heroTempleSunrise,
  abhishekam: GENERATED_ASSETS.categoryAbhishekam,
  homa: GENERATED_ASSETS.categoryHoma,
  pooja: GENERATED_ASSETS.categoryPooja,
  special: GENERATED_ASSETS.categorySpecial,
  sanctum: GENERATED_ASSETS.deityTempleSanctum,
};

/** Official AstroVed image URL (primary) */
export function getAstroVedTempleImage(slug: string): string | undefined {
  return ASTROVED_TEMPLE_IMAGES[slug];
}

/** Local fallback artwork matching each temple slug if remote image fails */
export function getTempleArtwork(slug: string, fallbackKey: AssetKey): string {
  const s = slug.toLowerCase();
  if (s === 'ketu' || s.includes('kethu')) return TEMPLE_ART.ketuArchDeity;
  if (s.includes('bhairava')) return PILLAR_ASSETS.bhairavaHeroArch;
  if (s.includes('lakshmi') || s.includes('kamadhenu')) return TEMPLE_ART.lakshmi;
  if (s.includes('ganesh') || s.includes('ganapathi') || s.includes('ganapati')) return TEMPLE_ART.ganapathi;
  if (s.includes('shiva') || s.includes('nandi') || s.includes('nataraj') || s.includes('nalvar') || s.includes('sharabha')) return TEMPLE_ART.shiva;
  if (s.includes('murug')) return TEMPLE_ART.muruga;
  if (s.includes('navagraha') || s.includes('budhan') || s.includes('guru') || s.includes('surya') || s.includes('chandra') || s.includes('sukra') || s.includes('chevvai') || s.includes('rahu')) return TEMPLE_ART.navagraha;
  if (s.includes('durga') || s.includes('varahi') || s.includes('pratyangira') || s.includes('angali') || s.includes('saraswati') || s.includes('bala-tripura') || s.includes('maha-meru') || s.includes('draupadi')) return TEMPLE_ART.durga;
  if (s.includes('shani')) return TEMPLE_ART.shani;
  if (s.includes('ayyappa') || s.includes('agastya') || s.includes('sai-baba') || s.includes('kuber')) return TEMPLE_ART.ayyappa;
  if (s.includes('vishnu') || s.includes('krishna') || s.includes('dhanvantri') || s.includes('hayagriva')) return TEMPLE_ART.venkateswara;
  return ASSET_BY_KEY[fallbackKey];
}
