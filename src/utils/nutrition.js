/**
 * Live per-ingredient macro aggregation helpers for MedTrack.
 */

export function getMealMacros(meal) {
  if (!meal) {
    return { carbs: 0, fiber: 0, netCarbs: 0, disabledCount: 0, totalCount: 0 };
  }

  const ingredients = Array.isArray(meal.ingredients) ? meal.ingredients : [];
  if (ingredients.length > 0 && typeof ingredients[0].carbs === 'number') {
    let carbs = 0;
    let fiber = 0;
    let disabledCount = 0;

    for (const ing of ingredients) {
      if (ing.enabled === false) {
        disabledCount += 1;
        continue;
      }
      carbs += Number(ing.carbs) || 0;
      fiber += Number(ing.fiber) || 0;
    }

    return {
      carbs: Math.round(carbs),
      fiber: Math.round(fiber),
      netCarbs: Math.max(0, Math.round(carbs - fiber)),
      disabledCount,
      totalCount: ingredients.length,
    };
  }

  const carbs = Math.max(0, Math.round(Number(meal.carbs) || 0));
  const fiber = Math.max(0, Math.round(Number(meal.fiberG) || 0));
  return {
    carbs,
    fiber,
    netCarbs: Math.max(0, carbs - fiber),
    disabledCount: 0,
    totalCount: ingredients.length,
  };
}

export function getDayMacros(day, psylliumTaken = false) {
  const b = getMealMacros(day?.breakfast);
  const l = getMealMacros(day?.lunch);
  const d = getMealMacros(day?.dinner);
  const psylliumFiber = psylliumTaken ? 4 : 0;

  const carbs = b.carbs + l.carbs + d.carbs;
  const fiber = b.fiber + l.fiber + d.fiber + psylliumFiber;
  return {
    carbs,
    fiber,
    netCarbs: Math.max(0, carbs - fiber),
  };
}
