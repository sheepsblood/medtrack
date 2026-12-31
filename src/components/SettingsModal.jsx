import { useRef, useState } from 'react';
import {
  Download,
  KeyRound,
  ShieldAlert,
  Store,
  Upload,
  X,
} from 'lucide-react';
import { OVERRIDE_CATEGORIES, STORES } from '../data/stores.js';
import { PSYLLIUM_DISCLAIMER } from '../data/exclusions.js';
import { exportStateAsJson, parseImportedState } from '../utils/storage.js';

export default function SettingsModal({
  isOpen,
  onClose,
  appState,
  onUpdateState,
  onImportState,
}) {
  const [importMessage, setImportMessage] = useState('');
  const importInputRef = useRef(null);

  if (!isOpen) return null;

  const {
    selectedStoreId,
    preferStoreBrands,
    brandOverrides,
    apiConfig,
    psylliumReminder,
    dailyCarbTarget = 75,
    perMealNetCarbLimit = 18,
  } = appState;

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseImportedState(text);
      onImportState(imported);
      setImportMessage('Backup imported successfully.');
    } catch (err) {
      setImportMessage(`Import failed: ${err.message}`);
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl bg-[#FAF8F3] p-4 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E7E2D8] pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#1B2421]">Settings &amp; Preferences</h2>
            <p className="text-[11px] text-[#52605B]">Stored locally in your browser only</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E2D8] bg-white text-[#1B2421]"
            aria-label="Close settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* Store & Savings Toggle */}
          <section className="rounded-2xl border border-[#E7E2D8] bg-white p-3.5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1B2421]">
              <Store className="h-4 w-4 text-[#234E3F]" />
              Default Store &amp; Savings
            </div>

            <div className="grid grid-cols-2 gap-2">
              {STORES.map((store) => (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => onUpdateState({ selectedStoreId: store.id })}
                  className={`min-h-[40px] rounded-xl border px-2 text-xs font-semibold transition ${
                    selectedStoreId === store.id
                      ? 'border-[#234E3F] bg-[#234E3F] text-white'
                      : 'border-[#E7E2D8] bg-[#FAF8F3] text-[#1B2421]'
                  }`}
                >
                  {store.name}
                </button>
              ))}
            </div>

            <label className="flex items-center justify-between gap-3 pt-1">
              <div>
                <div className="text-xs font-semibold text-[#1B2421]">
                  Prefer Store Brands for Savings
                </div>
                <div className="text-[11px] text-[#52605B]">
                  Oikos Triple Zero stays locked as default yogurt
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={preferStoreBrands}
                onClick={() => onUpdateState({ preferStoreBrands: !preferStoreBrands })}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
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
          </section>

          {/* Carb Targets */}
          <section className="rounded-2xl border border-[#E7E2D8] bg-white p-3.5 space-y-2.5">
            <h3 className="text-sm font-bold text-[#1B2421]">Carb Targets</h3>
            <p className="text-[11px] text-[#52605B]">
              Controls the daily carb ceiling and per-meal Net Carb badge colors (Green ≤ limit−3g, Amber up to limit, Red above limit).
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-[#52605B]">
                  Daily Carb Target (g)
                </label>
                <input
                  type="number"
                  min="30"
                  max="400"
                  value={dailyCarbTarget}
                  onChange={(e) => {
                    const val = Math.max(30, Number(e.target.value) || 75);
                    onUpdateState({ dailyCarbTarget: val });
                  }}
                  className="mt-0.5 w-full rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-xs tabular-nums outline-none focus:border-[#234E3F]"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-[#52605B]">
                  Per-Meal Net Limit (g)
                </label>
                <input
                  type="number"
                  min="8"
                  max="80"
                  value={perMealNetCarbLimit}
                  onChange={(e) => {
                    const val = Math.max(8, Number(e.target.value) || 18);
                    onUpdateState({ perMealNetCarbLimit: val });
                  }}
                  className="mt-0.5 w-full rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-xs tabular-nums outline-none focus:border-[#234E3F]"
                />
              </div>
            </div>
          </section>

          {/* Custom Brand Overrides */}
          <section className="rounded-2xl border border-[#E7E2D8] bg-white p-3.5 space-y-2.5">
            <h3 className="text-sm font-bold text-[#1B2421]">Custom Preferred Brands</h3>
            <p className="text-[11px] text-[#52605B]">
              Leave blank to use store defaults (or Oikos Triple Zero for Greek yogurt).
            </p>
            <div className="space-y-2">
              {OVERRIDE_CATEGORIES.map((cat) => (
                <div key={cat.key}>
                  <label className="text-[11px] font-semibold text-[#52605B]">{cat.label}</label>
                  <input
                    type="text"
                    value={brandOverrides[cat.key] || ''}
                    onChange={(e) =>
                      onUpdateState({
                        brandOverrides: { ...brandOverrides, [cat.key]: e.target.value },
                      })
                    }
                    placeholder={cat.defaultHint}
                    className="mt-0.5 w-full rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-xs outline-none focus:border-[#234E3F]"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* AI Vision API Keys (BYOK) */}
          <section className="rounded-2xl border border-[#E7E2D8] bg-white p-3.5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1B2421]">
              <KeyRound className="h-4 w-4 text-[#234E3F]" />
              AI Vision Scanner (Bring Your Own Key)
            </div>
            <p className="text-[11px] text-[#52605B]">
              No API keys are hardcoded or sent to any third-party server other than your selected provider. Keys are stored only in this browser&apos;s <code className="text-[#1B2421]">localStorage</code>.
            </p>

            <label className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF8F3] p-2.5 border border-[#E7E2D8]">
              <div>
                <div className="text-xs font-semibold text-[#1B2421]">Demo / Mock Mode</div>
                <div className="text-[11px] text-[#52605B]">Test scanner UI without an API key</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={apiConfig.demoMode}
                onClick={() =>
                  onUpdateState({ apiConfig: { ...apiConfig, demoMode: !apiConfig.demoMode } })
                }
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
                  apiConfig.demoMode ? 'bg-[#234E3F]' : 'bg-[#CBD5E1]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    apiConfig.demoMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateState({ apiConfig: { ...apiConfig, provider: 'gemini' } })}
                className={`min-h-[38px] rounded-xl border text-xs font-semibold ${
                  apiConfig.provider === 'gemini'
                    ? 'border-[#234E3F] bg-[#E6F2EC] text-[#1F5642]'
                    : 'border-[#E7E2D8] bg-[#FAF8F3] text-[#52605B]'
                }`}
              >
                Gemini Vision
              </button>
              <button
                type="button"
                onClick={() => onUpdateState({ apiConfig: { ...apiConfig, provider: 'openai' } })}
                className={`min-h-[38px] rounded-xl border text-xs font-semibold ${
                  apiConfig.provider === 'openai'
                    ? 'border-[#234E3F] bg-[#E6F2EC] text-[#1F5642]'
                    : 'border-[#E7E2D8] bg-[#FAF8F3] text-[#52605B]'
                }`}
              >
                OpenAI Vision
              </button>
            </div>

            {apiConfig.provider === 'gemini' ? (
              <div>
                <label className="text-[11px] font-semibold text-[#52605B]">Gemini API Key</label>
                <input
                  type="password"
                  value={apiConfig.geminiApiKey || ''}
                  onChange={(e) =>
                    onUpdateState({
                      apiConfig: { ...apiConfig, geminiApiKey: e.target.value },
                    })
                  }
                  placeholder="AIza..."
                  className="mt-0.5 w-full rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-xs outline-none focus:border-[#234E3F]"
                />
              </div>
            ) : (
              <div>
                <label className="text-[11px] font-semibold text-[#52605B]">OpenAI API Key</label>
                <input
                  type="password"
                  value={apiConfig.openaiApiKey || ''}
                  onChange={(e) =>
                    onUpdateState({
                      apiConfig: { ...apiConfig, openaiApiKey: e.target.value },
                    })
                  }
                  placeholder="sk-..."
                  className="mt-0.5 w-full rounded-xl border border-[#D8D1C4] bg-[#FAF8F3] px-3 py-2 text-xs outline-none focus:border-[#234E3F]"
                />
              </div>
            )}
          </section>

          {/* Psyllium Reminder & Non-Medical Disclaimer */}
          <section className="rounded-2xl border border-[#F3D9A6] bg-[#FEF8EB] p-3.5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#8C4A0E]">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              Psyllium Husk Reminder &amp; Disclaimer
            </div>
            <input
              type="text"
              value={psylliumReminder.timeLabel}
              onChange={(e) =>
                onUpdateState({
                  psylliumReminder: { ...psylliumReminder, timeLabel: e.target.value },
                })
              }
              className="w-full rounded-xl border border-[#F3D9A6] bg-white px-3 py-2 text-xs text-[#1B2421] outline-none"
            />
            <p className="text-[11px] leading-relaxed text-[#78430D]">{PSYLLIUM_DISCLAIMER}</p>
          </section>

          {/* JSON Export / Import Backup */}
          <section className="rounded-2xl border border-[#E7E2D8] bg-white p-3.5 space-y-2.5">
            <h3 className="text-sm font-bold text-[#1B2421]">Data Backup (JSON)</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => exportStateAsJson(appState)}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E2D8] bg-[#FAF8F3] text-xs font-semibold text-[#1B2421]"
              >
                <Download className="h-4 w-4 text-[#234E3F]" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E2D8] bg-[#FAF8F3] text-xs font-semibold text-[#1B2421]"
              >
                <Upload className="h-4 w-4 text-[#234E3F]" />
                Import JSON
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
            {importMessage && (
              <p className="text-[11px] font-medium text-[#1F5642]">{importMessage}</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
