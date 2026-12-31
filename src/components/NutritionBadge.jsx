import { NUTRITION_TAG_META } from '../data/exclusions.js';

/**
 * Net Carb tone thresholds:
 * - Default limit = 18g net carbs:
 *   - Green: <= 15g net (limit - 3)
 *   - Amber: 16g - 18g net
 *   - Red/Coral: > 18g net
 */
export function getNetCarbTone(netCarbs = 0, perMealNetCarbLimit = 18) {
  const limit = Number(perMealNetCarbLimit) > 0 ? Number(perMealNetCarbLimit) : 18;
  const greenMax = Math.max(0, limit - 3);

  if (netCarbs <= greenMax) {
    return {
      level: 'optimal',
      bg: 'bg-[#E6F2EC]',
      text: 'text-[#1F5642]',
      border: 'border-[#B9DEC9]',
      dot: 'bg-[#1F7A5A]',
    };
  }
  if (netCarbs <= limit) {
    return {
      level: 'moderate',
      bg: 'bg-[#FEF3DF]',
      text: 'text-[#8C4A0E]',
      border: 'border-[#F3D299]',
      dot: 'bg-[#D97706]',
    };
  }
  return {
    level: 'high',
    bg: 'bg-[#FDECEC]',
    text: 'text-[#9F1D2C]',
    border: 'border-[#F5C2C7]',
    dot: 'bg-[#D93848]',
  };
}

export function CarbBadge({ carbs = 0, fiberG = 0, perMealNetCarbLimit = 18, compact = false }) {
  const totalCarbs = Math.max(0, Number(carbs) || 0);
  const netCarbs = Math.max(0, totalCarbs - (Number(fiberG) || 0));
  const tone = getNetCarbTone(netCarbs, perMealNetCarbLimit);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-semibold tabular-nums whitespace-nowrap ${tone.bg} ${tone.text} ${tone.border} ${
        compact ? 'px-2 py-0.5 text-[10px] leading-tight' : 'px-2.5 py-0.5 text-[11px] leading-tight'
      }`}
      title={`Net carbs: ${netCarbs}g • Total carbs: ${totalCarbs}g • Fiber: ${fiberG}g`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
      {netCarbs}g net · {totalCarbs}g total
    </span>
  );
}

export default function NutritionBadge({ tag, compact = false }) {
  const meta = NUTRITION_TAG_META[tag] || {
    label: tag,
    bg: 'bg-[#F1EEE8]',
    text: 'text-[#44403C]',
    border: 'border-[#DED7CA]',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${meta.bg} ${meta.text} ${meta.border} ${
        compact ? 'px-2 py-0.5 text-[10px] leading-tight' : 'px-2.5 py-0.5 text-[11px] leading-tight'
      }`}
    >
      {meta.label}
    </span>
  );
}
