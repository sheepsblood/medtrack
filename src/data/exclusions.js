/**
 * Strict dietary exclusion guardrails for MedTrack.
 *
 * Rules:
 * 1. Seafood: TUNA ONLY (max 2–3 meals/week, preferring chunk light tuna in water or EVOO).
 *    Never allow salmon, sardines, mackerel, trout, cod, shrimp, tilapia, halibut, crab,
 *    lobster, scallops, mussels, clams, oysters, anchovies, herring, mahi, haddock, etc.
 * 2. Excluded produce: Never allow sweet potatoes, yams, okra, or grapefruit (incl. juice).
 */

export const EXCLUDED_PATTERNS = [
  // Non-tuna seafood
  { term: 'salmon', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'sardine', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'mackerel', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'trout', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'cod', reason: 'Excluded seafood (Tuna Only rule)', wordBoundary: true },
  { term: 'shrimp', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'prawn', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'tilapia', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'halibut', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'crab', reason: 'Excluded seafood (Tuna Only rule)', wordBoundary: true },
  { term: 'lobster', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'scallop', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'mussel', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'clam', reason: 'Excluded seafood (Tuna Only rule)', wordBoundary: true },
  { term: 'oyster', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'anchov', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'herring', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'haddock', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'mahi', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'snapper', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'calamari', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'squid', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'octopus', reason: 'Excluded seafood (Tuna Only rule)' },
  { term: 'catfish', reason: 'Excluded seafood (Tuna Only rule)' },
  // Excluded produce
  { term: 'sweet potato', reason: 'Excluded produce (no sweet potatoes/yams)' },
  { term: 'sweet potatoes', reason: 'Excluded produce (no sweet potatoes/yams)' },
  { term: 'yam', reason: 'Excluded produce (no sweet potatoes/yams)', wordBoundary: true },
  { term: 'yams', reason: 'Excluded produce (no sweet potatoes/yams)', wordBoundary: true },
  { term: 'okra', reason: 'Excluded produce (no okra)', wordBoundary: true },
  { term: 'grapefruit', reason: 'Excluded produce (no grapefruit/juice)' },
];

export const NUTRITION_TAG_META = {
  'Low-GI': {
    label: 'Low-GI',
    bg: 'bg-[#E6F2EC]',
    text: 'text-[#1F5642]',
    border: 'border-[#C7E0D4]',
  },
  'LDL-Lowering': {
    label: 'LDL-Lowering',
    bg: 'bg-[#E8F0F8]',
    text: 'text-[#1E4B7A]',
    border: 'border-[#C5D8EC]',
  },
  'High Soluble Fiber': {
    label: 'High Soluble Fiber',
    bg: 'bg-[#FEF3DF]',
    text: 'text-[#8C4A0E]',
    border: 'border-[#F3D9A6]',
  },
  'No-Cook': {
    label: 'No-Cook',
    bg: 'bg-[#F1EEE8]',
    text: 'text-[#44403C]',
    border: 'border-[#DED7CA]',
  },
  'Batch-Prep': {
    label: 'Batch-Prep',
    bg: 'bg-[#F3E8F6]',
    text: 'text-[#6B2F7D]',
    border: 'border-[#E1C6EA]',
  },
  'Leftover': {
    label: 'Leftover',
    bg: 'bg-[#EEF2F6]',
    text: 'text-[#334155]',
    border: 'border-[#CBD5E1]',
  },
};

export function checkExclusionViolation(text) {
  if (!text || typeof text !== 'string') return null;
  const lower = text.toLowerCase();
  for (const rule of EXCLUDED_PATTERNS) {
    if (rule.wordBoundary) {
      const re = new RegExp(`\\b${rule.term}\\b`, 'i');
      if (re.test(lower)) {
        return { term: rule.term, reason: rule.reason };
      }
    } else if (lower.includes(rule.term)) {
      return { term: rule.term, reason: rule.reason };
    }
  }
  return null;
}

export function isTunaItem(text) {
  if (!text || typeof text !== 'string') return false;
  return /\btuna\b/i.test(text);
}

export function countTunaMealsInWeek(days) {
  if (!Array.isArray(days)) return 0;
  let count = 0;
  for (const day of days) {
    for (const slot of ['breakfast', 'lunch', 'dinner']) {
      const meal = day[slot];
      if (!meal) continue;
      if (
        isTunaItem(meal.title) ||
        isTunaItem(meal.summary) ||
        (meal.ingredients || []).some((ing) => ing.itemId === 'tuna_chunk_light')
      ) {
        count += 1;
      }
    }
  }
  return count;
}

export const PSYLLIUM_DISCLAIMER =
  'Non-medical note: Mix plain, unflavored psyllium husk with at least 8 oz of water and drink promptly. Space psyllium at least 2 hours before or after oral medications or supplements to avoid reduced absorption, per your doctor’s or pharmacist’s guidance.';
