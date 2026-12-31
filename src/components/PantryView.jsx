import { useState } from 'react';
import { Camera, Minus, Package, Plus, Trash2 } from 'lucide-react';
import { CATALOG_ITEMS } from '../data/stores.js';

const CATALOG_OPTIONS = Object.values(CATALOG_ITEMS).sort((a, b) => a.name.localeCompare(b.name));

export default function PantryView({
  pantryItems,
  onAddOrUpdatePantry,
  onAdjustPantryQty,
  onDeletePantryItem,
  onGoToPantryScan,
}) {
  const [selectedItemId, setSelectedItemId] = useState('chickpeas');
  const [qty, setQty] = useState(1);
  const [status, setStatus] = useState('In stock');

  const handleAdd = (e) => {
    e.preventDefault();
    const meta = CATALOG_ITEMS[selectedItemId];
    if (!meta) return;
    onAddOrUpdatePantry({
      itemId: selectedItemId,
      name: meta.name,
      qty: Math.max(0.5, Number(qty) || 1),
      unit: meta.unit,
      status: status.trim() || 'In stock',
    });
    setQty(1);
    setStatus('In stock');
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#234E3F] p-4 text-white shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#D5E6DF]">
              <Package className="h-3.5 w-3.5" />
              Auto-Synced Home Inventory
            </div>
            <h2 className="mt-1 text-lg font-semibold">Pantry &amp; Fridge</h2>
            <p className="mt-0.5 text-xs text-[#D5E6DF]">
              Items tracked here automatically subtract from your active Grocery List so you never buy duplicates.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToPantryScan}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#234E3F] shadow-sm active:scale-95 transition"
          >
            <Camera className="h-4 w-4" />
            Scan
          </button>
        </div>
      </section>

      {/* Quick Manual Add */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[#E7E2D8] bg-white p-4 shadow-sm space-y-3"
      >
        <h3 className="text-sm font-bold text-[#1B2421]">Add Item You Already Have</h3>
        <div className="space-y-2">
          <select
            value={selectedItemId}
            onChange={(e) => setSelectedItemId(e.target.value)}
            className="w-full rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2.5 text-sm outline-none focus:border-[#234E3F]"
          >
            {CATALOG_OPTIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.aisle})
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              step="0.5"
              min="0.5"
              max="20"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-24 rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-sm text-center tabular-nums outline-none focus:border-[#234E3F]"
              aria-label="Quantity on hand"
            />
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              placeholder="e.g. Half bottle, 2 cans"
              className="flex-1 rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-sm outline-none focus:border-[#234E3F]"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full min-h-[44px] rounded-xl bg-[#234E3F] text-sm font-semibold text-white active:scale-[0.99] transition"
        >
          Save to Pantry &amp; Update Grocery List
        </button>
      </form>

      {/* Current Inventory List */}
      <section className="rounded-2xl border border-[#E7E2D8] bg-white overflow-hidden shadow-sm">
        <div className="flex items-center justify-between bg-[#F7F4EC] px-4 py-3">
          <h3 className="text-sm font-bold text-[#1B2421]">Currently On Hand</h3>
          <span className="rounded-full bg-white border border-[#E7E2D8] px-2.5 py-0.5 text-[11px] font-semibold text-[#52605B] tabular-nums">
            {pantryItems.length} item{pantryItems.length === 1 ? '' : 's'}
          </span>
        </div>

        {pantryItems.length === 0 ? (
          <div className="p-6 text-center text-xs text-[#52605B]">
            Your pantry is empty. Add items above or use the AI Pantry Scanner to subtract what you already own.
          </div>
        ) : (
          <ul className="divide-y divide-[#EFECE4]">
            {pantryItems.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 p-3.5">
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-[#1B2421] leading-snug">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#52605B]">
                    {item.status || 'In stock'} • {item.updatedAt || 'Saved locally'}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-[#E7E2D8] bg-[#FAF8F3] p-0.5">
                    <button
                      type="button"
                      onClick={() => onAdjustPantryQty(item.id, -0.5)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#1B2421] shadow-xs active:scale-90"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[34px] text-center text-xs font-bold tabular-nums text-[#1B2421]">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdjustPantryQty(item.id, 0.5)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#1B2421] shadow-xs active:scale-90"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeletePantryItem(item.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-[#94A3B8] hover:bg-[#FDF2F2] hover:text-[#DC2626]"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
