import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { getMealMacros } from '../utils/nutrition.js';
import { getNetCarbTone } from './NutritionBadge.jsx';

export default function MealDetailModal({
  meal,
  dayName,
  slotLabel,
  perMealNetCarbLimit = 18,
  onToggleIngredient,
  onResetIngredients,
  onClose,
}) {
  if (!meal) return null;

  const macros = getMealMacros(meal);
  const netTone = getNetCarbTone(macros.netCarbs, perMealNetCarbLimit);
  const ingredients = Array.isArray(meal.ingredients) ? meal.ingredients : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] flex flex-col overflow-hidden rounded-t-3xl bg-[#FAF8F3] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E7E2D8] bg-white px-4 pt-4 pb-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#234E3F]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {dayName} {slotLabel} • Ingredient Breakdown
            </div>
            <h3 className="mt-1 text-base font-bold leading-snug text-[#1B2421]">
              {meal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ingredient breakdown"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E7E2D8] bg-[#FAF8F3] text-[#1B2421]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Live Summary Strip */}
        <div className="grid grid-cols-3 gap-2 border-b border-[#E7E2D8] bg-white px-4 py-3 text-center">
          <div className={`rounded-2xl border px-2 py-2 ${netTone.bg} ${netTone.border}`}>
            <div className={`text-xl font-extrabold tabular-nums ${netTone.text}`}>
              {macros.netCarbs}g
            </div>
            <div className={`text-[10px] font-semibold uppercase tracking-wide ${netTone.text}`}>
              Net Carbs
            </div>
          </div>
          <div className="rounded-2xl border border-[#E7E2D8] bg-[#FAF8F3] px-2 py-2">
            <div className="text-xl font-bold tabular-nums text-[#1B2421]">{macros.carbs}g</div>
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#52605B]">
              Total Carbs
            </div>
          </div>
          <div className="rounded-2xl border border-[#E7E2D8] bg-[#FAF8F3] px-2 py-2">
            <div className="text-xl font-bold tabular-nums text-[#1B2421]">{macros.fiber}g</div>
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#52605B]">
              Fiber
            </div>
          </div>
        </div>

        {/* Scrollable Ingredient Toggles */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          <div className="flex items-center justify-between gap-2 pb-1">
            <p className="text-[11px] text-[#52605B]">
              Toggle items off to adjust meal macros, daily bars &amp; grocery list live.
            </p>
            {macros.disabledCount > 0 && (
              <button
                type="button"
                onClick={onResetIngredients}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#234E3F] px-2.5 py-1 text-[11px] font-semibold text-white active:scale-95 transition"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>

          {ingredients.map((ing) => {
            const isOn = ing.enabled !== false;
            const ingCarbs = Math.max(0, Number(ing.carbs) || 0);
            const ingFiber = Math.max(0, Number(ing.fiber) || 0);
            const ingNet = Math.max(0, ingCarbs - ingFiber);
            const highImpact = ingNet >= 6;

            return (
              <div
                key={ing.id}
                onClick={() => onToggleIngredient(ing.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleIngredient(ing.id);
                  }
                }}
                className={`flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3 transition active:scale-[0.99] ${
                  !isOn
                    ? 'border-[#E7E2D8] bg-[#F4F1EA] opacity-65'
                    : highImpact
                    ? 'border-[#F3D299] bg-[#FFFBF2]'
                    : 'border-[#E7E2D8] bg-white'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`text-sm font-semibold leading-snug ${
                        isOn ? 'text-[#1B2421]' : 'line-through text-[#64748B]'
                      }`}
                    >
                      {ing.name}
                    </span>
                    {highImpact && (
                      <span className="rounded-full border border-[#F3D299] bg-[#FEF3DF] px-2 py-0.5 text-[10px] font-bold text-[#8C4A0E]">
                        High-impact ({ingNet}g net)
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#52605B] tabular-nums">
                    {ing.amount} · {ingCarbs}g total · {ingFiber}g fiber ·{' '}
                    <span className={highImpact && isOn ? 'font-bold text-[#8C4A0E]' : 'font-semibold text-[#1B2421]'}>
                      {ingNet}g net
                    </span>
                  </div>
                </div>

                {/* Large Thumb-Friendly Toggle Switch */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  aria-label={`Toggle ${ing.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleIngredient(ing.id);
                  }}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                    isOn ? 'bg-[#234E3F]' : 'bg-[#CBD5E1]'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition ${
                      isOn ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer Action */}
        <div className="flex items-center gap-2 border-t border-[#E7E2D8] bg-white px-4 py-3 safe-pb">
          <button
            type="button"
            disabled={macros.disabledCount === 0}
            onClick={onResetIngredients}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E2D8] bg-[#FAF8F3] px-3.5 text-xs font-semibold text-[#1B2421] disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Ingredients
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 min-h-[44px] rounded-xl bg-[#234E3F] text-sm font-bold text-white active:scale-[0.99] transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
