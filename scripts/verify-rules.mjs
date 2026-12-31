import { CATALOG_ITEMS } from '../src/data/stores.js';
import { STARTER_WEEK_PLAN, SWAP_LIBRARY } from '../src/data/mealPlan.js';
import { checkExclusionViolation, countTunaMealsInWeek } from '../src/data/exclusions.js';

let failures = 0;

function checkText(context, text) {
  const hit = checkExclusionViolation(text);
  if (hit) {
    console.error(`❌ EXCLUSION VIOLATION in ${context}: matched "${hit.term}" (${hit.reason}) -> ${text}`);
    failures += 1;
  }
}

// 1. Check entire catalog & store-brand mappings
for (const [id, item] of Object.entries(CATALOG_ITEMS)) {
  checkText(`CATALOG_ITEMS.${id}.name`, item.name);
  checkText(`CATALOG_ITEMS.${id}.note`, item.note || '');
  for (const [storeId, mapping] of Object.entries(item.stores || {})) {
    checkText(`CATALOG_ITEMS.${id}.${storeId}.primary`, mapping.primary);
    checkText(`CATALOG_ITEMS.${id}.${storeId}.national`, mapping.national || '');
    checkText(`CATALOG_ITEMS.${id}.${storeId}.backup`, mapping.backup || '');
  }
}

// 2. Verify Yogurt default is ALWAYS Oikos Triple Zero across all stores
for (const storeId of ['hannaford', 'market_basket', 'walmart', 'any']) {
  const primary = CATALOG_ITEMS.oikos_yogurt.stores[storeId].primary;
  if (!primary.includes('Oikos Triple Zero')) {
    console.error(`❌ YOGURT RULE VIOLATION at ${storeId}: primary pick is "${primary}"`);
    failures += 1;
  }
}

function verifyMealIngredients(context, meal) {
  if (!Array.isArray(meal.ingredients) || meal.ingredients.length === 0) {
    console.error(`❌ INGREDIENT ARRAY MISSING in ${context}`);
    failures += 1;
    return;
  }
  let carbSum = 0;
  let fiberSum = 0;
  for (const ing of meal.ingredients) {
    checkText(`${context}.ingredient.${ing.id}`, ing.name || '');
    if (
      typeof ing.id !== 'string' ||
      typeof ing.name !== 'string' ||
      typeof ing.amount !== 'string' ||
      typeof ing.carbs !== 'number' ||
      typeof ing.fiber !== 'number' ||
      typeof ing.enabled !== 'boolean'
    ) {
      console.error(`❌ INVALID INGREDIENT SCHEMA in ${context}.${ing.id}`);
      failures += 1;
    }
    carbSum += ing.carbs;
    fiberSum += ing.fiber;
  }
  if (carbSum !== meal.carbs) {
    console.error(`❌ CARB SUM MISMATCH in ${context}: ingredients=${carbSum} vs meal.carbs=${meal.carbs}`);
    failures += 1;
  }
  if (fiberSum !== meal.fiberG) {
    console.error(`❌ FIBER SUM MISMATCH in ${context}: ingredients=${fiberSum} vs meal.fiberG=${meal.fiberG}`);
    failures += 1;
  }
}

// 3. Check 7-Day Starter Plan (under 75g total carbs/day + exact ingredient sums)
for (const day of STARTER_WEEK_PLAN) {
  let dayCarbs = 0;
  for (const slot of ['breakfast', 'lunch', 'dinner']) {
    const meal = day[slot];
    if (!meal) continue;
    checkText(`${day.dayName}.${slot}.title`, meal.title);
    checkText(`${day.dayName}.${slot}.summary`, meal.summary);
    if (typeof meal.carbs !== 'number' || Number.isNaN(meal.carbs) || meal.carbs < 0) {
      console.error(`❌ CARB DATA MISSING in ${day.dayName}.${slot} (${meal.id})`);
      failures += 1;
    }
    verifyMealIngredients(`${day.dayName}.${slot}`, meal);
    dayCarbs += meal.carbs;
  }
  if (dayCarbs >= 75) {
    console.error(`❌ DAILY CARB CEILING EXCEEDED on ${day.dayName}: ${dayCarbs}g (must be < 75g)`);
    failures += 1;
  }
}

// 4. Verify tuna frequency guardrail (2–3x/week)
const tunaCount = countTunaMealsInWeek(STARTER_WEEK_PLAN);
if (tunaCount < 2 || tunaCount > 3) {
  console.error(`❌ TUNA FREQUENCY VIOLATION: starter plan has ${tunaCount} tuna meals (expected 2–3).`);
  failures += 1;
}

// 5. Check 1-Click Swap Library
for (const [slot, options] of Object.entries(SWAP_LIBRARY)) {
  for (const opt of options) {
    checkText(`SWAP_LIBRARY.${slot}.${opt.id}.title`, opt.title);
    checkText(`SWAP_LIBRARY.${slot}.${opt.id}.summary`, opt.summary);
    if (typeof opt.carbs !== 'number' || Number.isNaN(opt.carbs) || opt.carbs < 0) {
      console.error(`❌ CARB DATA MISSING in SWAP_LIBRARY.${slot}.${opt.id}`);
      failures += 1;
    }
    verifyMealIngredients(`SWAP_LIBRARY.${slot}.${opt.id}`, opt);
  }
}

if (failures > 0) {
  console.error(`\nFailed with ${failures} dietary rule violation(s).`);
  process.exit(1);
}

console.log('✅ All MedTrack dietary exclusions, Oikos yogurt lock, and tuna-only guardrails passed!');
console.log(`   Catalog items checked: ${Object.keys(CATALOG_ITEMS).length}`);
console.log(`   Starter plan days checked: ${STARTER_WEEK_PLAN.length}`);
console.log(`   Tuna meals in starter plan: ${tunaCount}/week (2–3× target)`);
console.log(`   Swap options checked: ${Object.values(SWAP_LIBRARY).flat().length}`);
