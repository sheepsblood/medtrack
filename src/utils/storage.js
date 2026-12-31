import { STARTER_WEEK_PLAN, INITIAL_PANTRY_ITEMS } from '../data/mealPlan.js';

const STORAGE_KEY = 'medtrack_state_v1';

export function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getDefaultState() {
  return {
    version: 1,
    selectedStoreId: 'hannaford',
    preferStoreBrands: true,
    brandOverrides: {
      yogurt: '',
      olive_oil: '',
      bread: '',
      tuna: '',
      supplements: '',
    },
    apiConfig: {
      provider: 'gemini', // 'gemini' | 'openai'
      geminiApiKey: '',
      openaiApiKey: '',
      demoMode: true,
    },
    psylliumReminder: {
      enabled: true,
      timeLabel: 'With morning or afternoon meal (2 hrs from meds)',
      dailyLog: {}, // { 'YYYY-MM-DD': { psyllium: boolean, waterOz: number, snack: boolean } }
    },
    weekPlan: STARTER_WEEK_PLAN,
    pantryItems: INITIAL_PANTRY_ITEMS,
    acquiredMap: {}, // { [itemId]: { acquiredQty: number, checked: boolean } }
    customGroceryItems: [],
    scanHistory: [],
  };
}

export function loadAppState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const defaults = getDefaultState();
    return {
      ...defaults,
      ...parsed,
      brandOverrides: { ...defaults.brandOverrides, ...(parsed.brandOverrides || {}) },
      apiConfig: { ...defaults.apiConfig, ...(parsed.apiConfig || {}) },
      psylliumReminder: {
        ...defaults.psylliumReminder,
        ...(parsed.psylliumReminder || {}),
        dailyLog: { ...(parsed.psylliumReminder?.dailyLog || {}) },
      },
      weekPlan: Array.isArray(parsed.weekPlan) && parsed.weekPlan.length === 7 ? parsed.weekPlan : defaults.weekPlan,
      pantryItems: Array.isArray(parsed.pantryItems) ? parsed.pantryItems : defaults.pantryItems,
      acquiredMap: parsed.acquiredMap || {},
      customGroceryItems: Array.isArray(parsed.customGroceryItems) ? parsed.customGroceryItems : [],
      scanHistory: Array.isArray(parsed.scanHistory) ? parsed.scanHistory.slice(0, 20) : [],
    };
  } catch {
    return getDefaultState();
  }
}

export function saveAppState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function exportStateAsJson(state) {
  const safeCopy = {
    ...state,
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(safeCopy, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `medtrack-backup-${getTodayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedState(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid backup JSON file.');
  }
  const defaults = getDefaultState();
  return {
    ...defaults,
    ...parsed,
    brandOverrides: { ...defaults.brandOverrides, ...(parsed.brandOverrides || {}) },
    apiConfig: { ...defaults.apiConfig, ...(parsed.apiConfig || {}) },
    psylliumReminder: {
      ...defaults.psylliumReminder,
      ...(parsed.psylliumReminder || {}),
      dailyLog: { ...(parsed.psylliumReminder?.dailyLog || {}) },
    },
    weekPlan: Array.isArray(parsed.weekPlan) && parsed.weekPlan.length === 7 ? parsed.weekPlan : defaults.weekPlan,
    pantryItems: Array.isArray(parsed.pantryItems) ? parsed.pantryItems : defaults.pantryItems,
    acquiredMap: parsed.acquiredMap || {},
    customGroceryItems: Array.isArray(parsed.customGroceryItems) ? parsed.customGroceryItems : [],
  };
}
