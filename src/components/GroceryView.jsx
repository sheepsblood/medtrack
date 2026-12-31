import { useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Lock,
  Minus,
  Plus,
  Store,
  Trash2,
} from 'lucide-react';
import NutritionBadge from './NutritionBadge.jsx';
import { AISLE_ORDER, STORES } from '../data/stores.js';
import { checkExclusionViolation } from '../data/exclusions.js';

export default function GroceryView({
  groceryData,
  selectedStoreId,
  onSelectStore,
  preferStoreBrands,
  onToggleStoreBrands,
  onToggleChecked,
  onAdjustAcquired,
  onAddCustomItem,
  onDeleteCustomItem,
  onClearChecked,
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAisle, setNewAisle] = useState('Produce');
  const [newQty, setNewQty] = useState(1);
  const [formWarning, setFormWarning] = useState('');
  const [collapsedAisles, setCollapsedAisles] = useState({});
  const [showCovered, setShowCovered] = useState(false);

  const activeStore = STORES.find((s) => s.id === selectedStoreId) || STORES[0];
  const { grouped, stats } = groceryData;
  const pct = stats.totalToBuy > 0 ? Math.round((stats.completedCount / stats.totalToBuy) * 100) : 100;

  const toggleAisle = (aisle) => {
    setCollapsedAisles((prev) => ({ ...prev, [aisle]: !prev[aisle] }));
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const violation = checkExclusionViolation(trimmed);
    if (violation) {
      setFormWarning(`Blocked by dietary rule: ${violation.reason} ("${violation.term}").`);
      return;
    }
    onAddCustomItem({
      id: `custom_${Date.now()}`,
      name: trimmed,
      aisle: newAisle,
      qty: Math.max(1, Number(newQty) || 1),
      unit: 'item',
    });
    setNewName('');
    setNewQty(1);
    setFormWarning('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Store Selector Card */}
      <section className="rounded-2xl border border-[#E7E2D8] bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Store className="h-4 w-4 text-[#234E3F]" />
            <span className="text-sm font-bold text-[#1B2421]">Shopping Store</span>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-semibold text-[#52605B]">
            <span>Store Brands</span>
            <button
              type="button"
              role="switch"
              aria-checked={preferStoreBrands}
              onClick={onToggleStoreBrands}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                preferStoreBrands ? 'bg-[#234E3F]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                  preferStoreBrands ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </label>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STORES.map((store) => {
            const active = store.id === selectedStoreId;
            return (
              <button
                key={store.id}
                type="button"
                onClick={() => onSelectStore(store.id)}
                className={`min-h-[40px] rounded-xl border px-2 py-1.5 text-xs font-semibold transition active:scale-95 ${
                  active
                    ? 'border-[#234E3F] bg-[#234E3F] text-white'
                    : 'border-[#E7E2D8] bg-[#FAF8F3] text-[#1B2421] hover:border-[#234E3F]/50'
                }`}
              >
                {store.shortName}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-[#52605B]">{activeStore.tagline}</p>
      </section>

      {/* Progress & Quick Actions */}
      <section className="rounded-2xl bg-[#234E3F] p-4 text-white shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs text-[#D5E6DF]">Shopping Progress</div>
            <div className="text-xl font-bold tabular-nums">
              {stats.completedCount} / {stats.totalToBuy} items
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold tabular-nums">{pct}%</div>
            {stats.partialCount > 0 && (
              <div className="text-[11px] text-[#F4C465] font-medium">
                {stats.partialCount} partial in cart
              </div>
            )}
          </div>
        </div>
        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-[#A7D4BD] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowCovered((v) => !v)}
            className="text-[11px] font-medium text-[#D5E6DF] underline underline-offset-2"
          >
            {showCovered ? 'Hide' : 'Show'} {stats.coveredCount} already in pantry
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
            >
              + Add Item
            </button>
            {stats.completedCount > 0 && (
              <button
                type="button"
                onClick={onClearChecked}
                className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium text-[#E5F2EC] hover:bg-white/20"
              >
                Uncheck All
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Manual Add Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="rounded-2xl border border-[#234E3F]/30 bg-white p-3.5 shadow-sm space-y-2.5"
        >
          <div className="text-sm font-bold text-[#1B2421]">Add Custom Grocery Item</div>
          <input
            type="text"
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
              if (formWarning) setFormWarning('');
            }}
            placeholder="e.g. Unsalted pistachios, sparkling water"
            className="w-full rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2.5 text-sm outline-none focus:border-[#234E3F]"
          />
          <div className="flex gap-2">
            <select
              value={newAisle}
              onChange={(e) => setNewAisle(e.target.value)}
              className="flex-1 rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-sm outline-none focus:border-[#234E3F]"
            >
              {AISLE_ORDER.map((aisle) => (
                <option key={aisle} value={aisle}>
                  {aisle}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              max="20"
              value={newQty}
              onChange={(e) => setNewQty(e.target.value)}
              className="w-20 rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-sm text-center tabular-nums outline-none focus:border-[#234E3F]"
            />
          </div>
          {formWarning && (
            <div className="flex items-start gap-2 rounded-xl border border-[#F5C2C7] bg-[#FDF2F2] p-2.5 text-xs text-[#991B1B]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{formWarning}</span>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setFormWarning('');
              }}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-[#52605B]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#234E3F] px-4 py-2 text-xs font-semibold text-white"
            >
              Save to List
            </button>
          </div>
        </form>
      )}

      {/* Aisle-Grouped Items */}
      <div className="space-y-3">
        {AISLE_ORDER.map((aisle) => {
          const allAisleItems = grouped[aisle] || [];
          const visibleItems = showCovered
            ? allAisleItems
            : allAisleItems.filter((item) => !item.coveredByPantry);
          if (visibleItems.length === 0) return null;

          const remainingInAisle = visibleItems.filter((i) => !i.coveredByPantry && !i.checked).length;
          const isCollapsed = Boolean(collapsedAisles[aisle]);

          return (
            <section
              key={aisle}
              className="overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleAisle(aisle)}
                className="flex w-full items-center justify-between bg-[#F7F4EC] px-4 py-3 text-left"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#1B2421]">{aisle}</span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#52605B] border border-[#E7E2D8] tabular-nums">
                    {remainingInAisle} left
                  </span>
                </div>
                {isCollapsed ? (
                  <ChevronDown className="h-4 w-4 text-[#52605B]" />
                ) : (
                  <ChevronUp className="h-4 w-4 text-[#52605B]" />
                )}
              </button>

              {!isCollapsed && (
                <ul className="divide-y divide-[#EFECE4]">
                  {visibleItems.map((item) => {
                    const isPartial =
                      !item.coveredByPantry &&
                      !item.checked &&
                      item.acquiredQty > 0 &&
                      item.acquiredQty < item.neededQty;

                    return (
                      <li
                        key={item.itemId}
                        className={`p-3.5 transition ${
                          item.checked && !item.coveredByPantry ? 'bg-[#FAF8F3]/75' : 'bg-white'
                        } ${item.coveredByPantry ? 'opacity-65 bg-[#F4F8F6]' : ''}`}
                      >
                        <div className="flex items-start gap-3">
                          {/* Large 44px+ Tap Target Checkbox */}
                          <button
                            type="button"
                            disabled={item.coveredByPantry}
                            onClick={() => onToggleChecked(item.itemId, item.neededQty)}
                            aria-label={`Mark ${item.name} ${item.checked ? 'unchecked' : 'checked'}`}
                            className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition active:scale-95 ${
                              item.coveredByPantry
                                ? 'border-[#A7D4BD] bg-[#E6F2EC] text-[#234E3F]'
                                : item.checked
                                ? 'border-[#234E3F] bg-[#234E3F] text-white'
                                : isPartial
                                ? 'border-[#D97706] bg-[#FEF3C7] text-[#B45309]'
                                : 'border-[#CBD5E1] bg-white hover:border-[#234E3F]'
                            }`}
                          >
                            {item.checked ? (
                              <Check className="h-5 w-5 stroke-[2.8]" />
                            ) : isPartial ? (
                              <span className="text-xs font-bold tabular-nums">
                                {item.acquiredQty}/{item.neededQty}
                              </span>
                            ) : null}
                          </button>

                          {/* Product Match Details */}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div
                                  className={`text-sm font-semibold leading-snug ${
                                    item.checked && !item.coveredByPantry
                                      ? 'line-through text-[#64748B]'
                                      : 'text-[#1B2421]'
                                  }`}
                                >
                                  {item.name}
                                </div>
                                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#52605B] tabular-nums">
                                  {item.coveredByPantry ? (
                                    <span className="text-[#1F5642] font-semibold">
                                      Covered by pantry ({item.onHandQty} on hand)
                                    </span>
                                  ) : (
                                    <span>
                                      Need {item.neededQty} × {item.unit}
                                      {item.partialOnHand && ` (${item.onHandQty} in pantry)`}
                                    </span>
                                  )}
                                  {isPartial && (
                                    <span className="rounded-full bg-[#FEF3DF] border border-[#F3D9A6] px-2 py-0.5 text-[10px] font-semibold text-[#8C4A0E]">
                                      {item.acquiredQty} of {item.neededQty} acquired —{' '}
                                      {item.neededQty - item.acquiredQty} still needed
                                    </span>
                                  )}
                                </div>
                              </div>

                              {item.isCustomItem && (
                                <button
                                  type="button"
                                  onClick={() => onDeleteCustomItem(item.itemId)}
                                  className="p-1.5 text-[#94A3B8] hover:text-[#DC2626]"
                                  aria-label={`Remove ${item.name}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              )}
                            </div>

                            {/* Store Primary Pick & Out-of-Stock Backup */}
                            {!item.coveredByPantry && (
                              <div className="mt-2 rounded-xl bg-[#FAF8F3] border border-[#ECE7DC] p-2.5 text-[11px] space-y-1">
                                <div className="flex items-start gap-1.5">
                                  <span className="shrink-0 font-bold text-[#234E3F]">Pick:</span>
                                  <span className="text-[#1B2421] font-medium leading-snug">
                                    {item.primaryPick}
                                    {item.lockedBrand && (
                                      <span className="ml-1 inline-flex items-center gap-0.5 rounded bg-[#E6F2EC] px-1.5 py-0.5 text-[9px] font-bold text-[#1F5642]">
                                        <Lock className="h-2.5 w-2.5" /> Default
                                      </span>
                                    )}
                                    {item.isCustomOverride && (
                                      <span className="ml-1 rounded bg-[#E8F0F8] px-1.5 py-0.5 text-[9px] font-bold text-[#1E4B7A]">
                                        Custom
                                      </span>
                                    )}
                                  </span>
                                </div>
                                <div className="flex items-start gap-1.5">
                                  <span className="shrink-0 font-semibold text-[#64748B]">Backup:</span>
                                  <span className="text-[#52605B] leading-snug">{item.backupPick}</span>
                                </div>
                              </div>
                            )}

                            {/* Tags & Quantity Stepper */}
                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap gap-1">
                                {item.tags.slice(0, 3).map((tag) => (
                                  <NutritionBadge key={tag} tag={tag} compact />
                                ))}
                              </div>

                              {!item.coveredByPantry && item.neededQty > 1 && (
                                <div className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2D8] bg-[#FAF8F3] p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => onAdjustAcquired(item.itemId, -1, item.neededQty)}
                                    className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#1B2421] shadow-xs active:scale-90"
                                    aria-label="Decrease acquired count"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="min-w-[36px] text-center text-[11px] font-bold tabular-nums text-[#1B2421]">
                                    {item.checked ? item.neededQty : item.acquiredQty}/{item.neededQty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onAdjustAcquired(item.itemId, 1, item.neededQty)}
                                    className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#1B2421] shadow-xs active:scale-90"
                                    aria-label="Increase acquired count"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
