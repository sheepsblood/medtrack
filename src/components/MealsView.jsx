import { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Circle,
  Clock,
  Droplets,
  Flame,
  Info,
  Link2,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import NutritionBadge, { CarbBadge } from './NutritionBadge.jsx';
import MealDetailModal from './MealDetailModal.jsx';
import { SWAP_LIBRARY } from '../data/mealPlan.js';
import { PSYLLIUM_DISCLAIMER, countTunaMealsInWeek, isTunaItem } from '../data/exclusions.js';
import { getDayMacros, getMealMacros } from '../utils/nutrition.js';

const SLOT_LABELS = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
};

export default function MealsView({
  weekPlan,
  onSwapMeal,
  onResetPlan,
  onToggleIngredient,
  onResetMealIngredients,
  dailyLog,
  onToggleDailyRoutine,
  todayKey,
  dailyCarbTarget = 75,
  perMealNetCarbLimit = 18,
}) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [swapTarget, setSwapTarget] = useState(null); // { dayIndex, slot }
  const [inspectTarget, setInspectTarget] = useState(null); // { dayIndex, slot }
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const day = weekPlan[selectedDayIndex] || weekPlan[0];
  const todayRoutine = dailyLog?.[todayKey] || { psyllium: false, water: false, snack: false };
  const tunaCount = countTunaMealsInWeek(weekPlan);
  const dayMacros = getDayMacros(day, Boolean(todayRoutine.psyllium));

  const carbTarget = Number(dailyCarbTarget) > 0 ? Number(dailyCarbTarget) : 75;
  const carbRatio = dayMacros.carbs / carbTarget;
  const carbPct = Math.min(100, Math.round(carbRatio * 100));
  const carbBarClass =
    carbRatio > 1 ? 'bg-[#F06B6B]' : carbRatio >= 0.85 ? 'bg-[#F4C465]' : 'bg-[#7DD3A8]';

  const netTarget = Math.max(25, carbTarget - 25);
  const netRatio = dayMacros.netCarbs / netTarget;
  const netPct = Math.min(100, Math.round(netRatio * 100));
  const netBarClass =
    netRatio > 1 ? 'bg-[#F06B6B]' : netRatio >= 0.85 ? 'bg-[#F4C465]' : 'bg-[#7DD3A8]';

  const fiberTarget = 25;
  const fiberPct = Math.min(100, Math.round((dayMacros.fiber / fiberTarget) * 100));

  const cookingSessions = weekPlan.reduce((acc, d) => {
    for (const s of ['breakfast', 'lunch', 'dinner']) {
      if (d[s]?.effort === 'Batch-Prep') acc += 1;
    }
    return acc;
  }, 0);

  const inspectedMeal =
    inspectTarget && weekPlan[inspectTarget.dayIndex]
      ? weekPlan[inspectTarget.dayIndex][inspectTarget.slot]
      : null;

  const handleSelectSwap = (replacementMeal) => {
    if (!swapTarget) return;
    onSwapMeal(swapTarget.dayIndex, swapTarget.slot, replacementMeal);
    setSwapTarget(null);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Compact Weekly Guardrail Summary + Live Daily Progress Bars */}
      <section className="rounded-2xl bg-[#234E3F] p-4 text-white shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-[#E5F2EC]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Under-{carbTarget}g Mediterranean • T2D &amp; LDL
            </div>
            <h2 className="mt-2 text-lg font-semibold leading-snug">
              7-Day Low-Effort Starter Plan
            </h2>
            <p className="mt-0.5 text-xs text-[#D5E6DF]">
              {cookingSessions} cooking session{cookingSessions === 1 ? '' : 's'} • Tuna only ({tunaCount}/3 weekly)
            </p>
          </div>
          <button
            type="button"
            onClick={onResetPlan}
            title="Reset to built-in 7-day starter plan"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 active:scale-95 transition"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {/* Live Daily Progress Bars */}
        <div className="mt-3 space-y-2.5 rounded-xl bg-white/10 p-3">
          {/* Daily Net Carbs */}
          <div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-white">Daily Net Carbs</span>
              <span className="font-bold tabular-nums text-white">{dayMacros.netCarbs}g net</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className={`h-full rounded-full transition-all duration-300 ${netBarClass}`}
                style={{ width: `${netPct}%` }}
              />
            </div>
          </div>

          {/* Daily Total Carbs */}
          <div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-white">Daily Total Carbs</span>
              <span className="font-bold tabular-nums text-white">
                {dayMacros.carbs}g / {carbTarget}g
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className={`h-full rounded-full transition-all duration-300 ${carbBarClass}`}
                style={{ width: `${carbPct}%` }}
              />
            </div>
          </div>

          {/* Daily Total Fiber */}
          <div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#E5F2EC]">Daily Total Fiber</span>
              <span className="font-bold tabular-nums text-[#E5F2EC]">
                {dayMacros.fiber}g / {fiberTarget}g+
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#A7D4BD] transition-all duration-300"
                style={{ width: `${fiberPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Daily Routine Add-On Tracker */}
      <section className="rounded-2xl border border-[#E7E2D8] bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-[#234E3F]" />
            <h3 className="text-sm font-semibold text-[#1B2421]">Daily Routine Add-On</h3>
          </div>
          <button
            type="button"
            onClick={() => setShowDisclaimer((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-medium text-[#52605B] border border-[#E7E2D8] hover:bg-[#F1EEE8]"
          >
            <Info className="h-3 w-3" />
            Safety Note
          </button>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onToggleDailyRoutine('psyllium')}
            className={`flex min-h-[46px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition active:scale-[0.99] ${
              todayRoutine.psyllium
                ? 'border-[#234E3F]/40 bg-[#E6F2EC] text-[#1B2421]'
                : 'border-[#E7E2D8] bg-[#FAF8F3] text-[#1B2421]'
            }`}
          >
            {todayRoutine.psyllium ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#234E3F]" />
            ) : (
              <Circle className="h-5 w-5 shrink-0 text-[#9CA3AF]" />
            )}
            <div className="min-w-0">
              <div className="text-xs font-semibold leading-tight">Psyllium Husk + 8+ oz Water</div>
              <div className="text-[11px] text-[#52605B]">Plain, unflavored • 2 hrs from meds</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onToggleDailyRoutine('snack')}
            className={`flex min-h-[46px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition active:scale-[0.99] ${
              todayRoutine.snack
                ? 'border-[#234E3F]/40 bg-[#E6F2EC] text-[#1B2421]'
                : 'border-[#E7E2D8] bg-[#FAF8F3] text-[#1B2421]'
            }`}
          >
            {todayRoutine.snack ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#234E3F]" />
            ) : (
              <Circle className="h-5 w-5 shrink-0 text-[#9CA3AF]" />
            )}
            <div className="min-w-0">
              <div className="text-xs font-semibold leading-tight">Optional Low-GI Snack</div>
              <div className="text-[11px] text-[#52605B]">Walnuts/almonds, hummus+veg, or Oikos</div>
            </div>
          </button>
        </div>

        {showDisclaimer && (
          <div className="mt-2.5 rounded-xl border border-[#F3D9A6] bg-[#FEF8EB] p-2.5 text-[11px] leading-relaxed text-[#78430D]">
            {PSYLLIUM_DISCLAIMER}
          </div>
        )}
      </section>

      {/* Horizontal Day Selector Pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {weekPlan.map((d, idx) => {
          const isActive = idx === selectedDayIndex;
          const hasBatch =
            d.breakfast?.effort === 'Batch-Prep' ||
            d.lunch?.effort === 'Batch-Prep' ||
            d.dinner?.effort === 'Batch-Prep';
          return (
            <button
              key={d.dayName}
              type="button"
              onClick={() => setSelectedDayIndex(idx)}
              className={`relative flex min-w-[60px] shrink-0 flex-col items-center rounded-2xl border px-2.5 py-2 transition active:scale-95 ${
                isActive
                  ? 'border-[#234E3F] bg-[#234E3F] text-white shadow-sm'
                  : 'border-[#E7E2D8] bg-white text-[#1B2421] hover:border-[#C7D4CE]'
              }`}
            >
              <span className={`text-[10px] font-medium ${isActive ? 'text-[#D5E6DF]' : 'text-[#52605B]'}`}>
                {d.label}
              </span>
              <span className="text-sm font-bold">{d.shortDay}</span>
              {hasBatch && (
                <span
                  className={`mt-0.5 h-1.5 w-1.5 rounded-full ${isActive ? 'bg-[#F4C465]' : 'bg-[#6B2F7D]'}`}
                  title="Batch-Prep Day"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Day Header */}
      <div className="flex items-center justify-between px-0.5">
        <div>
          <h3 className="text-base font-bold text-[#1B2421]">
            {day.dayName} <span className="font-normal text-[#52605B]">• {day.label}</span>
          </h3>
          <p className="text-xs text-[#52605B]">Tap any meal to inspect or toggle ingredients</p>
        </div>
        <span className="rounded-full bg-[#E6F2EC] px-2.5 py-1 text-[11px] font-semibold text-[#1F5642] tabular-nums">
          Target 25–35g fiber
        </span>
      </div>

      {/* Meal Cards (Tappable to inspect ingredients) */}
      <div className="space-y-3">
        {['breakfast', 'lunch', 'dinner'].map((slot) => {
          const meal = day[slot];
          if (!meal) return null;
          const macros = getMealMacros(meal);
          const isBatch = Boolean(meal.batchLabel);
          const isLeftover = Boolean(meal.leftoverLabel);
          const tunaMeal = isTunaItem(meal.title) || isTunaItem(meal.summary);

          return (
            <article
              key={`${day.dayIndex}-${slot}`}
              onClick={() => setInspectTarget({ dayIndex: day.dayIndex, slot })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setInspectTarget({ dayIndex: day.dayIndex, slot });
                }
              }}
              className="cursor-pointer rounded-2xl border border-[#E7E2D8] bg-white p-4 shadow-sm transition hover:border-[#234E3F]/50 active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#234E3F]">
                      {SLOT_LABELS[slot]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#52605B]">
                      <Clock className="h-3 w-3" />
                      {meal.prepTime}
                    </span>
                    {tunaMeal && (
                      <span className="rounded-full bg-[#E8F0F8] border border-[#C5D8EC] px-2 py-0.5 text-[10px] font-semibold text-[#1E4B7A]">
                        Tuna Only
                      </span>
                    )}
                    {macros.disabledCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#C7E0D4] bg-[#E6F2EC] px-2 py-0.5 text-[10px] font-semibold text-[#1F5642]">
                        <SlidersHorizontal className="h-2.5 w-2.5" />
                        Customized · {macros.disabledCount} off
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1 text-[15px] font-semibold leading-snug text-[#1B2421]">
                    {meal.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSwapTarget({ dayIndex: day.dayIndex, slot });
                  }}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border border-[#E7E2D8] bg-[#FAF8F3] px-2.5 text-xs font-semibold text-[#234E3F] hover:bg-[#E6F2EC] active:scale-95 transition"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  Swap
                </button>
              </div>

              {(isBatch || isLeftover) && (
                <div
                  className={`mt-2 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    isBatch
                      ? 'bg-[#F3E8F6] text-[#6B2F7D] border border-[#E1C6EA]'
                      : 'bg-[#EEF2F6] text-[#334155] border border-[#CBD5E1]'
                  }`}
                >
                  {isBatch ? <Flame className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
                  {isBatch ? meal.batchLabel : meal.leftoverLabel}
                </div>
              )}

              <p className="mt-2 text-xs leading-relaxed text-[#52605B]">{meal.summary}</p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(meal.tags || []).map((tag) => (
                    <NutritionBadge key={tag} tag={tag} compact />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full border border-[#E7E2D8] bg-[#FAF8F3] px-2 py-0.5 text-[10px] font-semibold text-[#1B2421] tabular-nums">
                    ~{macros.fiber}g fiber
                  </span>
                  <CarbBadge
                    carbs={macros.carbs}
                    fiberG={macros.fiber}
                    perMealNetCarbLimit={perMealNetCarbLimit}
                    compact
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tap-to-Inspect Meal Ingredient Drawer */}
      {inspectTarget && inspectedMeal && (
        <MealDetailModal
          meal={inspectedMeal}
          dayName={weekPlan[inspectTarget.dayIndex]?.dayName || ''}
          slotLabel={SLOT_LABELS[inspectTarget.slot] || ''}
          perMealNetCarbLimit={perMealNetCarbLimit}
          onToggleIngredient={(ingredientId) =>
            onToggleIngredient(inspectTarget.dayIndex, inspectTarget.slot, ingredientId)
          }
          onResetIngredients={() =>
            onResetMealIngredients(inspectTarget.dayIndex, inspectTarget.slot)
          }
          onClose={() => setInspectTarget(null)}
        />
      )}

      {/* 1-Click Swap Bottom Sheet */}
      {swapTarget && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
          onClick={() => setSwapTarget(null)}
        >
          <div
            className="w-full max-w-lg rounded-t-3xl bg-[#FAF8F3] p-4 shadow-2xl sm:rounded-3xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D8]">
              <div>
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#234E3F]">
                  <Sparkles className="h-3.5 w-3.5" />
                  1-Click Compliant Swap
                </div>
                <h3 className="text-base font-bold text-[#1B2421]">
                  {weekPlan[swapTarget.dayIndex]?.dayName} {SLOT_LABELS[swapTarget.slot]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSwapTarget(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#E7E2D8] text-[#1B2421]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-2.5 text-xs text-[#52605B]">
              Every option is low-effort and auto-updates your grocery list. Strict exclusions enforced: tuna-only seafood, zero sweet potatoes, okra, or grapefruit.
            </p>

            <div className="mt-3 space-y-2.5">
              {(SWAP_LIBRARY[swapTarget.slot] || []).map((option) => {
                const optMacros = getMealMacros(option);
                const isTuna = isTunaItem(option.title) || isTunaItem(option.summary);
                const overTunaLimit = isTuna && tunaCount >= 3;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectSwap(option)}
                    className="w-full rounded-2xl border border-[#E7E2D8] bg-white p-3.5 text-left transition hover:border-[#234E3F] active:scale-[0.99]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-[#1B2421]">{option.title}</span>
                      <span className="shrink-0 text-[11px] font-medium text-[#52605B]">
                        {option.prepTime}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#52605B]">{option.summary}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(option.tags || []).map((tag) => (
                          <NutritionBadge key={tag} tag={tag} compact />
                        ))}
                        {overTunaLimit && (
                          <span className="rounded-full bg-[#FEF3DF] px-2 py-0.5 text-[10px] font-semibold text-[#8C4A0E] border border-[#F3D9A6]">
                            Already {tunaCount} tuna meals/wk
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full border border-[#E7E2D8] bg-[#FAF8F3] px-2 py-0.5 text-[10px] font-semibold text-[#1B2421] tabular-nums">
                          ~{optMacros.fiber}g fiber
                        </span>
                        <CarbBadge
                          carbs={optMacros.carbs}
                          fiberG={optMacros.fiber}
                          perMealNetCarbLimit={perMealNetCarbLimit}
                          compact
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
