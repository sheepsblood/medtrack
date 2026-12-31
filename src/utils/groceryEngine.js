import { CATALOG_ITEMS, AISLE_ORDER, resolveStoreProduct } from '../data/stores.js';
import { DAILY_ROUTINE_ITEMS } from '../data/mealPlan.js';

/**
 * Aggregates required grocery quantities from the active 7-day meal plan
 * plus daily routine supplements (psyllium husk, chia, ground flax).
 */
export function calculateRequiredQuantities(days) {
  const totals = {};

  for (const day of days || []) {
    for (const slot of ['breakfast', 'lunch', 'dinner']) {
      const meal = day[slot];
      if (!meal || !Array.isArray(meal.ingredients)) continue;
      for (const ing of meal.ingredients) {
        if (!ing.itemId) continue;
        if (ing.enabled === false) continue;
        if (ing.groceryExcluded === true) continue;
        const qty = Number(ing.qty || 0);
        if (qty <= 0) continue;
        totals[ing.itemId] = (totals[ing.itemId] || 0) + qty;
      }
    }
  }

  for (const routine of DAILY_ROUTINE_ITEMS) {
    totals[routine.itemId] = Math.max(totals[routine.itemId] || 0, Number(routine.qty || 1));
  }

  // Round up realistically to whole purchasable packages/cans/units
  const rounded = {};
  for (const [itemId, rawQty] of Object.entries(totals)) {
    if (rawQty <= 0) continue;
    if (itemId === 'chicken_breast') {
      // Allow half-pound increments, min 1.5 lb for batch
      rounded[itemId] = Math.max(1, Math.ceil(rawQty * 2) / 2);
    } else if (itemId === 'lemons') {
      rounded[itemId] = Math.max(2, Math.ceil(rawQty));
    } else if (itemId === 'bell_pepper' || itemId === 'cucumber' || itemId === 'avocado') {
      rounded[itemId] = Math.max(1, Math.ceil(rawQty));
    } else {
      rounded[itemId] = Math.max(1, Math.ceil(rawQty - 0.05));
    }
  }

  return rounded;
}

/**
 * Builds the store-matched, pantry-adjusted master grocery list grouped by aisle.
 */
export function buildGroceryList({
  days,
  pantryItems,
  acquiredMap,
  storeId,
  preferStoreBrands,
  brandOverrides,
  customItems = [],
}) {
  const required = calculateRequiredQuantities(days);

  // Sum pantry inventory by itemId
  const pantryByItem = {};
  for (const p of pantryItems || []) {
    if (!p.itemId) continue;
    pantryByItem[p.itemId] = (pantryByItem[p.itemId] || 0) + Number(p.qty || 0);
  }

  const items = [];

  for (const [itemId, reqQty] of Object.entries(required)) {
    const meta = CATALOG_ITEMS[itemId];
    if (!meta) continue;
    const onHand = Number((pantryByItem[itemId] || 0).toFixed(2));
    const neededQty = Math.max(0, Math.ceil(reqQty - Math.floor(onHand + 0.01)));
    const partialOnHand = onHand > 0 && onHand < reqQty;
    const coveredByPantry = onHand >= reqQty;

    const acquiredEntry = acquiredMap?.[itemId] || { acquiredQty: 0, checked: false };
    const acquiredQty = Number(acquiredEntry.acquiredQty || 0);
    const isChecked =
      coveredByPantry ||
      Boolean(acquiredEntry.checked) ||
      (neededQty > 0 && acquiredQty >= neededQty);

    const storeMatch = resolveStoreProduct(itemId, storeId, preferStoreBrands, brandOverrides);

    items.push({
      itemId,
      name: meta.name,
      aisle: meta.aisle,
      unit: meta.unit,
      tags: meta.tags || [],
      note: meta.note || '',
      lockedBrand: Boolean(meta.lockedBrand),
      requiredQty: reqQty,
      onHandQty: onHand,
      neededQty,
      partialOnHand,
      coveredByPantry,
      acquiredQty,
      checked: isChecked,
      primaryPick: storeMatch.primary,
      backupPick: storeMatch.backup,
      isCustomOverride: storeMatch.isCustomOverride,
      isCustomItem: false,
    });
  }

  // Append any manual custom items
  for (const ci of customItems) {
    const acquiredEntry = acquiredMap?.[ci.id] || { acquiredQty: 0, checked: false };
    items.push({
      itemId: ci.id,
      name: ci.name,
      aisle: ci.aisle || 'Pantry/Canned',
      unit: ci.unit || 'item',
      tags: ci.tags || ['Low-GI'],
      note: ci.note || 'Added manually',
      lockedBrand: false,
      requiredQty: ci.qty || 1,
      onHandQty: 0,
      neededQty: ci.qty || 1,
      partialOnHand: false,
      coveredByPantry: false,
      acquiredQty: acquiredEntry.acquiredQty || 0,
      checked: Boolean(acquiredEntry.checked),
      primaryPick: ci.name,
      backupPick: 'Store brand equivalent',
      isCustomOverride: false,
      isCustomItem: true,
    });
  }

  // Group by store aisle order
  const grouped = {};
  for (const aisle of AISLE_ORDER) {
    grouped[aisle] = [];
  }
  for (const item of items) {
    if (!grouped[item.aisle]) grouped[item.aisle] = [];
    grouped[item.aisle].push(item);
  }

  // Sort unchecked first inside each aisle, then alphabetically
  for (const aisle of Object.keys(grouped)) {
    grouped[aisle].sort((a, b) => {
      if (a.coveredByPantry !== b.coveredByPantry) return a.coveredByPantry ? 1 : -1;
      if (a.checked !== b.checked) return a.checked ? 1 : -1;
      return a.name.localeCompare(b.name);
    });
  }

  const totalToBuy = items.filter((i) => !i.coveredByPantry).length;
  const completedCount = items.filter((i) => !i.coveredByPantry && i.checked).length;
  const coveredCount = items.filter((i) => i.coveredByPantry).length;
  const partialCount = items.filter(
    (i) => !i.coveredByPantry && !i.checked && i.acquiredQty > 0 && i.acquiredQty < i.neededQty
  ).length;

  return {
    items,
    grouped,
    stats: {
      totalItems: items.length,
      totalToBuy,
      completedCount,
      coveredCount,
      partialCount,
    },
  };
}
