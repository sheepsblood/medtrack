import { NUTRITION_TAG_META } from '../data/exclusions.js';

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
