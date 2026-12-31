import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Loader2,
  PackageSearch,
  Settings,
  ShoppingCart,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  analyzePhotoWithVision,
  fileToResizedBase64,
  runDemoScan,
} from '../utils/visionAi.js';
import { CATALOG_ITEMS, STORES } from '../data/stores.js';

export default function ScanView({
  initialMode = 'pantry',
  apiConfig,
  selectedStoreId,
  preferStoreBrands,
  groceryData,
  onApplyPantryScan,
  onApplyInStoreScan,
  onOpenSettings,
}) {
  const [mode, setMode] = useState(initialMode); // 'pantry' | 'instore'
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [appliedMessage, setAppliedMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const activeStore = STORES.find((s) => s.id === selectedStoreId) || STORES[0];
  const hasLiveKey =
    (apiConfig.provider === 'gemini' && Boolean(apiConfig.geminiApiKey?.trim())) ||
    (apiConfig.provider === 'openai' && Boolean(apiConfig.openaiApiKey?.trim()));

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setResult(null);
    setAppliedMessage('');
    setIsScanning(true);

    try {
      const { dataUrl, base64, mimeType } = await fileToResizedBase64(file);
      setPreviewUrl(dataUrl);
      const scanRes = await analyzePhotoWithVision({
        mode,
        base64,
        mimeType,
        apiConfig,
        storeId: selectedStoreId,
        preferStoreBrands,
        demoScenario: 'partial',
      });
      setResult(scanRes);
    } catch (err) {
      setError(err.message || 'Unable to analyze photo.');
    } finally {
      setIsScanning(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleRunDemo = (scenario) => {
    setError('');
    setAppliedMessage('');
    setPreviewUrl(null);
    setIsScanning(true);
    setTimeout(() => {
      const demo = runDemoScan(mode, selectedStoreId, preferStoreBrands, scenario);
      setResult(demo);
      setIsScanning(false);
    }, 450);
  };

  const handleConfirmPantry = () => {
    if (!result || !Array.isArray(result.items)) return;
    const valid = result.items.filter((i) => i.itemId);
    onApplyPantryScan(result.items);
    setAppliedMessage(
      `Updated Pantry with ${result.items.length} item${result.items.length === 1 ? '' : 's'} (${valid.length} matched & subtracted from Grocery List).`
    );
  };

  const handleConfirmInStore = () => {
    if (!result || !result.matchedItemId) return;
    const targetItem = groceryData.items.find((i) => i.itemId === result.matchedItemId);
    const needed = targetItem ? targetItem.neededQty : 1;
    const prevAcquired = targetItem ? targetItem.acquiredQty : 0;
    const newAcquired = prevAcquired + (result.quantityDetected || 1);
    onApplyInStoreScan(result.matchedItemId, result.quantityDetected || 1, needed);

    if (newAcquired >= needed) {
      setAppliedMessage(`Checked off "${targetItem?.name || result.productName}" on your Grocery List!`);
    } else {
      setAppliedMessage(
        `Adapted list: ${newAcquired} of ${needed} acquired — ${needed - newAcquired} still needed for "${targetItem?.name || result.productName}".`
      );
    }
  };

  const matchedGroceryItem =
    result?.mode === 'instore' && result.matchedItemId
      ? groceryData.items.find((i) => i.itemId === result.matchedItemId)
      : null;

  return (
    <div className="space-y-4 pb-6">
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#E7E2D8] bg-white p-1.5 shadow-sm">
        <button
          type="button"
          onClick={() => {
            setMode('pantry');
            setResult(null);
            setError('');
            setAppliedMessage('');
          }}
          className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl text-xs font-bold transition ${
            mode === 'pantry'
              ? 'bg-[#234E3F] text-white shadow-xs'
              : 'text-[#52605B] hover:bg-[#FAF8F3]'
          }`}
        >
          <PackageSearch className="h-4 w-4" />
          Mode A: Pantry
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('instore');
            setResult(null);
            setError('');
            setAppliedMessage('');
          }}
          className={`flex min-h-[46px] items-center justify-center gap-2 rounded-xl text-xs font-bold transition ${
            mode === 'instore'
              ? 'bg-[#234E3F] text-white shadow-xs'
              : 'text-[#52605B] hover:bg-[#FAF8F3]'
          }`}
        >
          <ShoppingCart className="h-4 w-4" />
          Mode B: In-Store
        </button>
      </div>

      {/* Mode Description & API Status */}
      <section className="rounded-2xl border border-[#E7E2D8] bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#1B2421]">
              {mode === 'pantry' ? 'Pantry & Fridge Scanner' : 'In-Store Grocery Scanner'}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#52605B]">
              {mode === 'pantry'
                ? 'Snap your fridge shelves or pantry staples before shopping. Recognized items are added to Home Inventory and subtracted from your Grocery List.'
                : `Snap a product or nutrition label while pushing your cart at ${activeStore.name}. Automatically checks off or adapts partial quantities, and flags excluded/high-sugar items.`}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E7E2D8] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-semibold text-[#1B2421]"
          >
            <Settings className="h-3 w-3" />
            {apiConfig.demoMode ? 'Demo Mode' : hasLiveKey ? apiConfig.provider.toUpperCase() : 'Set Key'}
          </button>
        </div>

        {/* Hidden Native Camera File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="mt-4 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isScanning}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#234E3F] px-4 text-sm font-bold text-white shadow-sm active:scale-[0.99] transition disabled:opacity-60"
          >
            {isScanning ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Analyzing Photo…
              </>
            ) : (
              <>
                <Camera className="h-5 w-5" />
                {mode === 'pantry' ? 'Take Pantry / Fridge Photo' : 'Scan Item or Nutrition Label'}
              </>
            )}
          </button>

          <label className="flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#CBD5E1] bg-[#FAF8F3] text-xs font-semibold text-[#52605B] hover:border-[#234E3F]">
            <Upload className="h-4 w-4" />
            Choose photo from library
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        </div>

        {/* Instant Demo Buttons */}
        <div className="mt-4 border-t border-[#EFECE4] pt-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#52605B]">
            <Sparkles className="h-3.5 w-3.5 text-[#234E3F]" />
            Try Demo Scan (no API key needed)
          </div>
          {mode === 'pantry' ? (
            <button
              type="button"
              onClick={() => handleRunDemo('pantry')}
              className="mt-2 w-full rounded-xl border border-[#E7E2D8] bg-[#FAF8F3] px-3 py-2 text-left text-xs font-semibold text-[#1B2421] hover:border-[#234E3F]"
            >
              Simulate Fridge Scan (Chickpeas, EVOO, Oikos)
            </button>
          ) : (
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleRunDemo('partial')}
                className="rounded-xl border border-[#E7E2D8] bg-[#FAF8F3] px-3 py-2 text-left text-xs font-semibold text-[#1B2421] hover:border-[#234E3F]"
              >
                Simulate 1 Can Chickpeas (Partial)
              </button>
              <button
                type="button"
                onClick={() => handleRunDemo('warning')}
                className="rounded-xl border border-[#F3D9A6] bg-[#FEF8EB] px-3 py-2 text-left text-xs font-semibold text-[#8C4A0E] hover:border-[#D97706]"
              >
                Simulate Grapefruit Warning
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Preview Thumbnail */}
      {previewUrl && (
        <div className="overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white p-2 shadow-sm">
          <img
            src={previewUrl}
            alt="Captured scan preview"
            className="max-h-56 w-full rounded-xl object-cover"
          />
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-[#F5C2C7] bg-[#FDF2F2] p-3.5 text-xs text-[#991B1B]">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold">Scan Error</div>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Scan Result Card */}
      {result && result.mode === 'pantry' && (
        <section className="rounded-2xl border border-[#234E3F]/30 bg-white p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1B2421]">Detected Pantry Items</h3>
            {result.isDemo && (
              <span className="rounded-full bg-[#FEF3DF] px-2 py-0.5 text-[10px] font-bold text-[#8C4A0E]">
                Demo
              </span>
            )}
          </div>
          <p className="text-xs text-[#52605B]">{result.summary}</p>
          <ul className="divide-y divide-[#EFECE4] rounded-xl border border-[#EFECE4]">
            {result.items.map((item, idx) => (
              <li key={`${item.name}-${idx}`} className="flex items-center justify-between gap-2 p-3 text-xs">
                <div>
                  <div className="font-semibold text-[#1B2421]">{item.name}</div>
                  <div className="text-[11px] text-[#52605B]">{item.status}</div>
                </div>
                <span className="rounded-full bg-[#E6F2EC] px-2.5 py-0.5 font-bold text-[#1F5642] tabular-nums">
                  {item.estimatedQty} {item.unit}
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={handleConfirmPantry}
            className="w-full min-h-[46px] rounded-xl bg-[#234E3F] text-sm font-bold text-white active:scale-[0.99] transition"
          >
            Update Pantry &amp; Subtract from Grocery List
          </button>
        </section>
      )}

      {result && result.mode === 'instore' && (
        <section className="rounded-2xl border border-[#E7E2D8] bg-white p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1B2421]">In-Store Scan Result</h3>
            {result.isDemo && (
              <span className="rounded-full bg-[#FEF3DF] px-2 py-0.5 text-[10px] font-bold text-[#8C4A0E]">
                Demo
              </span>
            )}
          </div>

          <div className="rounded-xl bg-[#FAF8F3] border border-[#E7E2D8] p-3">
            <div className="text-sm font-bold text-[#1B2421]">{result.productName}</div>
            <div className="mt-0.5 text-xs text-[#52605B]">
              {result.packageSize ? `${result.packageSize} • ` : ''}Detected quantity:{' '}
              <strong className="text-[#1B2421]">{result.quantityDetected}</strong>
            </div>
            <p className="mt-1 text-xs text-[#52605B]">{result.summary}</p>
          </div>

          {/* Warnings & Swaps */}
          {result.warnings?.length > 0 && (
            <div className="space-y-2">
              {result.warnings.map((w, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#F3D9A6] bg-[#FEF8EB] p-3 text-xs text-[#78430D]"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="h-4 w-4 text-[#B45309]" />
                    Dietary Alert ({w.type.replace('_', ' ')})
                  </div>
                  <p className="mt-1">{w.message}</p>
                  {w.swapSuggestion && (
                    <div className="mt-1.5 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] text-[#1B2421]">
                      <strong>Healthier swap at {activeStore.shortName}:</strong> {w.swapSuggestion}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Grocery List Adaptation Action */}
          {result.matchedItemId && CATALOG_ITEMS[result.matchedItemId] && (
            <div className="rounded-xl border border-[#C7E0D4] bg-[#F2F8F5] p-3 text-xs space-y-2">
              <div className="font-bold text-[#1F5642]">
                Matches Grocery Item: {CATALOG_ITEMS[result.matchedItemId].name}
              </div>
              {matchedGroceryItem && !matchedGroceryItem.coveredByPantry && (
                <div className="text-[#1B2421]">
                  List needs <strong>{matchedGroceryItem.neededQty}</strong> • Currently acquired:{' '}
                  <strong>{matchedGroceryItem.acquiredQty}</strong> • Scanning adds{' '}
                  <strong>+{result.quantityDetected}</strong>
                </div>
              )}
              <button
                type="button"
                onClick={handleConfirmInStore}
                className="w-full min-h-[44px] rounded-xl bg-[#234E3F] text-sm font-bold text-white active:scale-[0.99] transition"
              >
                {matchedGroceryItem &&
                matchedGroceryItem.acquiredQty + result.quantityDetected < matchedGroceryItem.neededQty
                  ? `Update Cart (${matchedGroceryItem.acquiredQty + result.quantityDetected} of ${matchedGroceryItem.neededQty} Acquired)`
                  : 'Check Off on Grocery List'}
              </button>
            </div>
          )}
        </section>
      )}

      {appliedMessage && (
        <div className="flex items-start gap-2 rounded-2xl border border-[#C7E0D4] bg-[#E6F2EC] p-3.5 text-xs font-semibold text-[#1F5642]">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{appliedMessage}</span>
        </div>
      )}
    </div>
  );
}
