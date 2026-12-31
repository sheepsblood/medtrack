import { STARTER_WEEK_PLAN, SWAP_LIBRARY, INITIAL_PANTRY_ITEMS } from '../data/mealPlan.js';

const STORAGE_KEY = 'medtrack_state_v1';

const MEAL_TEMPLATE_LOOKUP = (() => {
  const map = {};
  for (const day of STARTER_WEEK_PLAN) {
    for (const slot of ['breakfast', 'lunch', 'dinner']) {
      const meal = day[slot];
      if (meal?.id) {
        map[meal.id] = meal;
      }
    }
  }
  for (const slot of ['breakfast', 'lunch', 'dinner']) {
    for (const meal of SWAP_LIBRARY[slot] || []) {
      if (meal?.id) {
        map[meal.id] = meal;
      }
    }
  }
  return map;
})();

function cloneIngredient(ing, enabledOverride) {
  return {
    ...ing,
    enabled: typeof enabledOverride === 'boolean' ? enabledOverride : ing.enabled !== false,
  };
}

/**
 * Safely migrates previously saved meals in localStorage by merging in the latest
 * per-ingredient carbs/fiber arrays while preserving any existing `enabled: false` states.
 */
function migrateWeekPlan(weekPlan) {
  if (!Array.isArray(weekPlan) || weekPlan.length !== 7) return STARTER_WEEK_PLAN;

  return weekPlan.map((day) => {
    const nextDay = { ...day };
    for (const slot of ['breakfast', 'lunch', 'dinner']) {
      const savedMeal = day[slot];
      if (!savedMeal) continue;
      const template = MEAL_TEMPLATE_LOOKUP[savedMeal.id];
      if (!template) {
        // Custom/unknown meal: preserve intact
        nextDay[slot] = savedMeal;
        continue;
      }

      const savedIngs = Array.isArray(savedMeal.ingredients) ? savedMeal.ingredients : [];
      const hasRichSavedIngs =
        savedIngs.length > 0 && typeof savedIngs[0].id === 'string' && typeof savedIngs[0].carbs === 'number';

      if (hasRichSavedIngs) {
        // Preserve user's toggle states keyed by ingredient id
        const enabledById = {};
        for (const sIng of savedIngs) {
          enabledById[sIng.id] = sIng.enabled !== false;
        }
        nextDay[slot] = {
          ...template,
          ...savedMeal,
          carbs: template.carbs,
          fiberG: template.fiberG,
          ingredients: template.ingredients.map((tIng) =>
            cloneIngredient(tIng, enabledById[tIng.id])
          ),
        };
      } else {
        // Backfill new rich per-ingredient breakdown from template
        nextDay[slot] = {
          ...template,
          ingredients: template.ingredients.map((tIng) => cloneIngredient(tIng, true)),
        };
      }
    }
    return nextDay;
  });
}

export function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getDefaultState() {
  return {
    version: 2,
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
      dailyLog: {},
    },
    dailyCarbTarget: 75,
    perMealNetCarbLimit: 18,
    weekPlan: STARTER_WEEK_PLAN,
    pantryItems: INITIAL_PANTRY_ITEMS,
    acquiredMap: {},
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
      version: 2,
      brandOverrides: { ...defaults.brandOverrides, ...(parsed.brandOverrides || {}) },
      apiConfig: { ...defaults.apiConfig, ...(parsed.apiConfig || {}) },
      psylliumReminder: {
        ...defaults.psylliumReminder,
        ...(parsed.psylliumReminder || {}),
        dailyLog: { ...(parsed.psylliumReminder?.dailyLog || {}) },
      },
      dailyCarbTarget:
        typeof parsed.dailyCarbTarget === 'number' && parsed.dailyCarbTarget > 0
          ? parsed.dailyCarbTarget
          : defaults.dailyCarbTarget,
      perMealNetCarbLimit:
        typeof parsed.perMealNetCarbLimit === 'number' && parsed.perMealNetCarbLimit > 0
          ? parsed.perMealNetCarbLimit
          : defaults.perMealNetCarbLimit,
      weekPlan: migrateWeekPlan(parsed.weekPlan),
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
    version: 2,
    brandOverrides: { ...defaults.brandOverrides, ...(parsed.brandOverrides || {}) },
    apiConfig: { ...defaults.apiConfig, ...(parsed.apiConfig || {}) },
    psylliumReminder: {
      ...defaults.psylliumReminder,
      ...(parsed.psylliumReminder || {}),
      dailyLog: { ...(parsed.psylliumReminder?.dailyLog || {}) },
    },
    dailyCarbTarget:
      typeof parsed.dailyCarbTarget === 'number' && parsed.dailyCarbTarget > 0
        ? parsed.dailyCarbTarget
        : defaults.dailyCarbTarget,
    perMealNetCarbLimit:
      typeof parsed.perMealNetCarbLimit === 'number' && parsed.perMealNetCarbLimit > 0
        ? parsed.perMealNetCarbLimit
        : defaults.perMealNetCarbLimit,
    weekPlan: migrateWeekPlan(parsed.weekPlan),
    pantryItems: Array.isArray(parsed.pantryItems) ? parsed.pantryItems : defaults.pantryItems,
    acquiredMap: parsed.acquiredMap || {},
    customGroceryItems: Array.isArray(parsed.customGroceryItems) ? parsed.customGroceryItems : [],
  };
}
