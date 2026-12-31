import { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  Camera,
  Package,
  Settings,
  ShoppingCart,
  Store,
} from 'lucide-react';
import MealsView from './components/MealsView.jsx';
import GroceryView from './components/GroceryView.jsx';
import PantryView from './components/PantryView.jsx';
import ScanView from './components/ScanView.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import { STARTER_WEEK_PLAN } from './data/mealPlan.js';
import { CATALOG_ITEMS, STORES } from './data/stores.js';
import { buildGroceryList } from './utils/groceryEngine.js';
import { getTodayKey, loadAppState, saveAppState } from './utils/storage.js';

const TABS = [
  { id: 'meals', label: 'Meals', icon: CalendarDays },
  { id: 'grocery', label: 'Grocery List', icon: ShoppingCart },
  { id: 'pantry', label: 'Pantry', icon: Package },
  { id: 'scan', label: 'Scan', icon: Camera },
];

export default function App() {
  const [appState, setAppState] = useState(() => loadAppState());
  const [activeTab, setActiveTab] = useState('meals');
  const [scanInitialMode, setScanInitialMode] = useState('pantry');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const todayKey = useMemo(() => getTodayKey(), []);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const activeStore = useMemo(
    () => STORES.find((s) => s.id === appState.selectedStoreId) || STORES[0],
    [appState.selectedStoreId]
  );

  const groceryData = useMemo(
    () =>
      buildGroceryList({
        days: appState.weekPlan,
        pantryItems: appState.pantryItems,
        acquiredMap: appState.acquiredMap,
        storeId: appState.selectedStoreId,
        preferStoreBrands: appState.preferStoreBrands,
        brandOverrides: appState.brandOverrides,
        customItems: appState.customGroceryItems,
      }),
    [
      appState.weekPlan,
      appState.pantryItems,
      appState.acquiredMap,
      appState.selectedStoreId,
      appState.preferStoreBrands,
      appState.brandOverrides,
      appState.customGroceryItems,
    ]
  );

  const updateState = (patch) => {
    setAppState((prev) => ({ ...prev, ...patch }));
  };

  // Meal Planner handlers
  const handleSwapMeal = (dayIndex, slot, replacementMeal) => {
    setAppState((prev) => {
      const clonedMeal = {
        ...replacementMeal,
        ingredients: (replacementMeal.ingredients || []).map((ing) => ({
          ...ing,
          enabled: true,
        })),
      };
      const nextPlan = prev.weekPlan.map((day, idx) =>
        idx === dayIndex ? { ...day, [slot]: clonedMeal } : day
      );
      return { ...prev, weekPlan: nextPlan };
    });
  };

  const handleToggleIngredient = (dayIndex, slot, ingredientId) => {
    setAppState((prev) => {
      const nextPlan = prev.weekPlan.map((day, idx) => {
        if (idx !== dayIndex) return day;
        const meal = day[slot];
        if (!meal) return day;
        return {
          ...day,
          [slot]: {
            ...meal,
            ingredients: (meal.ingredients || []).map((ing) =>
              ing.id === ingredientId ? { ...ing, enabled: ing.enabled === false } : ing
            ),
          },
        };
      });
      return { ...prev, weekPlan: nextPlan };
    });
  };

  const handleResetMealIngredients = (dayIndex, slot) => {
    setAppState((prev) => {
      const nextPlan = prev.weekPlan.map((day, idx) => {
        if (idx !== dayIndex) return day;
        const meal = day[slot];
        if (!meal) return day;
        return {
          ...day,
          [slot]: {
            ...meal,
            ingredients: (meal.ingredients || []).map((ing) => ({ ...ing, enabled: true })),
          },
        };
      });
      return { ...prev, weekPlan: nextPlan };
    });
  };

  const handleResetPlan = () => {
    setAppState((prev) => ({
      ...prev,
      weekPlan: STARTER_WEEK_PLAN,
      acquiredMap: {},
    }));
  };

  const handleToggleDailyRoutine = (field) => {
    setAppState((prev) => {
      const existing = prev.psylliumReminder.dailyLog[todayKey] || {
        psyllium: false,
        snack: false,
      };
      return {
        ...prev,
        psylliumReminder: {
          ...prev.psylliumReminder,
          dailyLog: {
            ...prev.psylliumReminder.dailyLog,
            [todayKey]: {
              ...existing,
              [field]: !existing[field],
            },
          },
        },
      };
    });
  };

  // Grocery List handlers
  const handleToggleChecked = (itemId, neededQty) => {
    setAppState((prev) => {
      const current = prev.acquiredMap[itemId] || { acquiredQty: 0, checked: false };
      const nextChecked = !current.checked;
      return {
        ...prev,
        acquiredMap: {
          ...prev.acquiredMap,
          [itemId]: {
            acquiredQty: nextChecked ? neededQty : 0,
            checked: nextChecked,
          },
        },
      };
    });
  };

  const handleAdjustAcquired = (itemId, delta, neededQty) => {
    setAppState((prev) => {
      const current = prev.acquiredMap[itemId] || { acquiredQty: 0, checked: false };
      const base = current.checked ? neededQty : current.acquiredQty;
      const nextQty = Math.max(0, Math.min(neededQty, base + delta));
      return {
        ...prev,
        acquiredMap: {
          ...prev.acquiredMap,
          [itemId]: {
            acquiredQty: nextQty,
            checked: nextQty >= neededQty,
          },
        },
      };
    });
  };

  const handleAddCustomGroceryItem = (item) => {
    setAppState((prev) => ({
      ...prev,
      customGroceryItems: [...prev.customGroceryItems, item],
    }));
  };

  const handleDeleteCustomGroceryItem = (itemId) => {
    setAppState((prev) => ({
      ...prev,
      customGroceryItems: prev.customGroceryItems.filter((i) => i.id !== itemId),
    }));
  };

  const handleClearChecked = () => {
    setAppState((prev) => ({ ...prev, acquiredMap: {} }));
  };

  // Pantry handlers
  const handleAddOrUpdatePantry = ({ itemId, name, qty, unit, status }) => {
    setAppState((prev) => {
      const existingIdx = prev.pantryItems.findIndex((p) => p.itemId === itemId);
      const timestamp = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      if (existingIdx >= 0) {
        const updated = [...prev.pantryItems];
        updated[existingIdx] = {
          ...updated[existingIdx],
          qty: Number((updated[existingIdx].qty + qty).toFixed(2)),
          status: status || updated[existingIdx].status,
          updatedAt: `Updated ${timestamp}`,
        };
        return { ...prev, pantryItems: updated };
      }
      return {
        ...prev,
        pantryItems: [
          {
            id: `p_${itemId}_${Date.now()}`,
            itemId,
            name,
            qty,
            unit,
            status,
            updatedAt: `Added ${timestamp}`,
          },
          ...prev.pantryItems,
        ],
      };
    });
  };

  const handleAdjustPantryQty = (id, delta) => {
    setAppState((prev) => ({
      ...prev,
      pantryItems: prev.pantryItems
        .map((p) => (p.id === id ? { ...p, qty: Math.max(0, Number((p.qty + delta).toFixed(2))) } : p))
        .filter((p) => p.qty > 0),
    }));
  };

  const handleDeletePantryItem = (id) => {
    setAppState((prev) => ({
      ...prev,
      pantryItems: prev.pantryItems.filter((p) => p.id !== id),
    }));
  };

  // AI Scanner commit handlers
  const handleApplyPantryScan = (detectedItems) => {
    for (const item of detectedItems) {
      if (!item.itemId) continue;
      const meta = CATALOG_ITEMS[item.itemId];
      if (!meta) continue;
      handleAddOrUpdatePantry({
        itemId: item.itemId,
        name: meta.name,
        qty: Number(item.estimatedQty || 1),
        unit: item.unit || meta.unit,
        status: item.status || 'Scanned in pantry',
      });
    }
  };

  const handleApplyInStoreScan = (itemId, qtyDetected, neededQty) => {
    setAppState((prev) => {
      const current = prev.acquiredMap[itemId] || { acquiredQty: 0, checked: false };
      const nextQty = Math.min(neededQty, (current.acquiredQty || 0) + qtyDetected);
      return {
        ...prev,
        acquiredMap: {
          ...prev.acquiredMap,
          [itemId]: {
            acquiredQty: nextQty,
            checked: nextQty >= neededQty,
          },
        },
      };
    });
  };

  const remainingToBuy = groceryData.stats.totalToBuy - groceryData.stats.completedCount;

  return (
    <div className="min-h-screen bg-[#EFECE4] sm:py-4">
      <div className="mx-auto flex min-h-screen max-w-lg flex-col bg-[#FAF8F3] shadow-xl sm:min-h-[calc(100vh-2rem)] sm:overflow-hidden sm:rounded-[28px] sm:border sm:border-[#DDD6C8]">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E7E2D8] bg-[#FAF8F3]/95 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <img src="./icon.svg" alt="MedTrack" className="h-9 w-9 rounded-xl shadow-xs" />
            <div>
              <h1 className="text-[16px] font-bold leading-none text-[#1B2421]">MedTrack</h1>
              <button
                type="button"
                onClick={() => setActiveTab('grocery')}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#234E3F]"
              >
                <Store className="h-3 w-3" />
                {activeStore.shortName}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open Settings"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E2D8] bg-white text-[#1B2421] shadow-xs hover:border-[#234E3F] active:scale-95 transition"
          >
            <Settings className="h-5 w-5" />
          </button>
        </header>

        {/* Main Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-3.5 pt-3.5 pb-24">
          {activeTab === 'meals' && (
            <MealsView
              weekPlan={appState.weekPlan}
              onSwapMeal={handleSwapMeal}
              onResetPlan={handleResetPlan}
              onToggleIngredient={handleToggleIngredient}
              onResetMealIngredients={handleResetMealIngredients}
              dailyLog={appState.psylliumReminder.dailyLog}
              onToggleDailyRoutine={handleToggleDailyRoutine}
              todayKey={todayKey}
              dailyCarbTarget={appState.dailyCarbTarget}
              perMealNetCarbLimit={appState.perMealNetCarbLimit}
            />
          )}

          {activeTab === 'grocery' && (
            <GroceryView
              groceryData={groceryData}
              selectedStoreId={appState.selectedStoreId}
              onSelectStore={(id) => updateState({ selectedStoreId: id })}
              preferStoreBrands={appState.preferStoreBrands}
              onToggleStoreBrands={() =>
                updateState({ preferStoreBrands: !appState.preferStoreBrands })
              }
              onToggleChecked={handleToggleChecked}
              onAdjustAcquired={handleAdjustAcquired}
              onAddCustomItem={handleAddCustomGroceryItem}
              onDeleteCustomItem={handleDeleteCustomGroceryItem}
              onClearChecked={handleClearChecked}
            />
          )}

          {activeTab === 'pantry' && (
            <PantryView
              pantryItems={appState.pantryItems}
              onAddOrUpdatePantry={handleAddOrUpdatePantry}
              onAdjustPantryQty={handleAdjustPantryQty}
              onDeletePantryItem={handleDeletePantryItem}
              onGoToPantryScan={() => {
                setScanInitialMode('pantry');
                setActiveTab('scan');
              }}
            />
          )}

          {activeTab === 'scan' && (
            <ScanView
              initialMode={scanInitialMode}
              apiConfig={appState.apiConfig}
              selectedStoreId={appState.selectedStoreId}
              preferStoreBrands={appState.preferStoreBrands}
              groceryData={groceryData}
              onApplyPantryScan={handleApplyPantryScan}
              onApplyInStoreScan={handleApplyInStoreScan}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          )}
        </main>

        {/* Bottom Mobile-First Tab Bar (4 tabs) */}
        <nav className="sticky bottom-0 z-30 border-t border-[#E7E2D8] bg-white/95 backdrop-blur safe-pb">
          <div className="grid grid-cols-4 px-2 pt-1.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex min-h-[52px] flex-col items-center justify-center rounded-xl transition active:scale-95 ${
                    isActive ? 'text-[#234E3F]' : 'text-[#64748B]'
                  }`}
                >
                  <div className="relative">
                    <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
                    {tab.id === 'grocery' && remainingToBuy > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#234E3F] px-1 text-[9px] font-bold text-white tabular-nums">
                        {remainingToBuy}
                      </span>
                    )}
                  </div>
                  <span className={`mt-1 text-[11px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                    {tab.label}
                  </span>
                  {isActive && (
                    <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#234E3F]" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Settings Drawer / Modal */}
        <SettingsModal
          isOpen={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          appState={appState}
          onUpdateState={updateState}
          onImportState={(imported) => setAppState(imported)}
        />
      </div>
    </div>
  );
}
