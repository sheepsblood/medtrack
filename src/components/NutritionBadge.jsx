import { NUTRITION_TAG_META } from '../data/exclusions.js';

export function getCarbTone(carbs = 0, perMealCarbLimit = 45) {
  const limit = Number(perMealCarbLimit) > 0 ? Number(perMealCarbLimit) : 45;
  const greenMax = Math.max(0, limit - 10);

  if (carbs <= greenMax) {
    return {
      level: 'optimal',
      bg: 'bg-[#E6F2EC]',
      text: 'text-[#1F5642]',
      border: 'border-[#B9DEC9]',
      dot: 'bg-[#1F7A5A]',
    };
  }
  if (carbs <= limit) {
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

export function CarbBadge({ carbs = 0, fiberG = 0, perMealCarbLimit = 45, compact = false }) {
  const totalCarbs = Math.max(0, Number(carbs) || 0);
  const netCarbs = Math.max(0, totalCarbs - (Number(fiberG) || 0));
  const tone = getCarbTone(totalCarbs, perMealCarbLimit);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-semibold tabular-nums whitespace-nowrap ${tone.bg} ${tone.text} ${tone.border} ${
        compact ? 'px-2 py-0.5 text-[10px] leading-tight' : 'px-2.5 py-0.5 text-[11px] leading-tight'
      }`}
      title={`Total carbs: ${totalCarbs}g • Net carbs (minus fiber): ${netCarbs}g`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
      {totalCarbs}g carbs · {netCarbs}g net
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
