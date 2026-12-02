/**
 * Scalable Indian Animal Schema (Firestore & FastAPI compatible)
 * Designed to support thousands of Indian species across all 7 major taxonomic groups.
 * Every record distinguishes averages, ranges, estimates, and documented maximums,
 * and includes IUCN assessment dates plus present-day vs historical range data.
 */

export const CATEGORY_LIST = [
  { id: 'mammals', icon: 'paw', en: 'Mammals', ta: 'பாலூட்டிகள்' },
  { id: 'birds', icon: 'feather', en: 'Birds', ta: 'பறவைகள்' },
  { id: 'reptiles', icon: 'scale', en: 'Reptiles', ta: 'ஊர்வன' },
  { id: 'amphibians', icon: 'droplet', en: 'Amphibians', ta: 'இருவாழ்விகள்' },
  { id: 'freshwater_fish', icon: 'fish', en: 'Freshwater Fish', ta: 'நன்னீர் மீன்கள்' },
  { id: 'marine', icon: 'wave', en: 'Marine Animals', ta: 'கடல் வாழ் உயிரினங்கள்' },
  { id: 'invertebrates', icon: 'wing', en: 'Invertebrates', ta: 'முதுகெலும்பற்றவை' }
];

export const IUCN_ORDER = { CR: 1, EN: 2, VU: 3, NT: 4, LC: 5, DD: 6 };

export function makeAnimal(base) {
  return {
    id: base.id,
    commonName: base.commonName,
    scientificName: base.scientificName,
    tamilName: base.tamilName,
    category: base.category,
    iucnStatus: base.iucnStatus,
    iucnAssessmentDate: base.iucnAssessmentDate,
    habitats: base.habitats,
    regions: base.regions,
    modelType: base.modelType || 'quadruped',
    primaryColor: base.primaryColor || '#d4a853',
    secondaryColor: base.secondaryColor || '#2ec486',
    metrics: base.metrics, // { heightCm, weightKg, lifespanYears, speedKmh }
    mapCoords: base.mapCoords, // { present: [[lat, lon, label]], historical: [[lat, lon, label]] }
    profile: base.profile
  };
}
