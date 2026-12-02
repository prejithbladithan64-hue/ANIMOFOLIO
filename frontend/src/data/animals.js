import { ANIMALS_PART_1 } from './animals_part1.js';
import { ANIMALS_PART_2 } from './animals_part2.js';
export { CATEGORY_LIST, IUCN_ORDER } from './animals_core.js';

export const ANIMALS = [...ANIMALS_PART_1, ...ANIMALS_PART_2];

export function getAnimalById(id) {
  return ANIMALS.find((a) => a.id === id) || null;
}

export function searchAnimals({ query = '', category = 'all', habitat = 'all', region = 'all', status = 'all', sort = 'name', lang = 'en' }) {
  const q = query.trim().toLowerCase();
  let list = ANIMALS.filter((a) => {
    if (category !== 'all' && a.category !== category) return false;
    if (habitat !== 'all' && !a.habitats.includes(habitat)) return false;
    if (region !== 'all' && !a.regions.some((r) => r.toLowerCase().includes(region.toLowerCase()))) return false;
    if (status !== 'all' && a.iucnStatus !== status) return false;
    if (q) {
      const hay = [
        a.commonName.en,
        a.commonName.ta,
        a.tamilName,
        a.scientificName,
        ...a.regions
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sort === 'status') {
    const order = { CR: 1, EN: 2, VU: 3, NT: 4, LC: 5, DD: 6 };
    list = [...list].sort((a, b) => (order[a.iucnStatus] || 9) - (order[b.iucnStatus] || 9));
  } else {
    list = [...list].sort((a, b) => (a.commonName[lang] || a.commonName.en).localeCompare(b.commonName[lang] || b.commonName.en));
  }
  return list;
}
