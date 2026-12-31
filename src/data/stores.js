/**
 * Store selector definitions, aisle order, and exact product matching catalog
 * for Hannaford, Market Basket, Walmart, and Any / Custom Store.
 *
 * Locked-in rule:
 * - Yogurt Default is ALWAYS Oikos Triple Zero Nonfat Greek Yogurt across all stores.
 *   Backup: Chobani Zero Sugar or Fage Total 0%.
 */

export const STORES = [
  {
    id: 'hannaford',
    name: 'Hannaford',
    shortName: 'Hannaford',
    houseBrands: ['Hannaford', "Nature's Promise", 'Taste of Inspirations'],
    accent: '#2D6A4F',
    tagline: "House brands: Hannaford, Nature's Promise, Taste of Inspirations",
  },
  {
    id: 'market_basket',
    name: 'Market Basket',
    shortName: 'Market Basket',
    houseBrands: ['Market Basket'],
    accent: '#B91C1C',
    tagline: 'House brand: Market Basket',
  },
  {
    id: 'walmart',
    name: 'Walmart',
    shortName: 'Walmart',
    houseBrands: ['Great Value', 'Marketside', 'bettergoods'],
    accent: '#1D4ED8',
    tagline: 'House brands: Great Value, Marketside, bettergoods',
  },
  {
    id: 'any',
    name: 'Any / Custom Store',
    shortName: 'Any Store',
    houseBrands: ['Store Brand'],
    accent: '#57534E',
    tagline: 'Generic national & store-brand equivalents',
  },
];

export const AISLE_ORDER = [
  'Produce',
  'Poultry/Deli',
  'Dairy',
  'Pantry/Canned',
  'Frozen',
  'Supplements',
];

export const OVERRIDE_CATEGORIES = [
  { key: 'yogurt', label: 'Greek Yogurt', defaultHint: 'Oikos Triple Zero' },
  { key: 'olive_oil', label: 'Extra Virgin Olive Oil', defaultHint: 'Store Brand EVOO' },
  { key: 'bread', label: 'Whole-Grain Bread & Tortillas', defaultHint: 'Thin-sliced sprouted / high-fiber' },
  { key: 'tuna', label: 'Canned / Pouched Tuna', defaultHint: 'Chunk light in water or EVOO' },
  { key: 'supplements', label: 'Psyllium & Omega-3 Seeds', defaultHint: 'Plain unflavored psyllium husk' },
];

/**
 * Master catalog of every grocery item used by the 7-day starter plan
 * and 1-click swap library.
 */
export const CATALOG_ITEMS = {
  oikos_yogurt: {
    id: 'oikos_yogurt',
    name: 'Oikos Triple Zero Nonfat Greek Yogurt',
    aisle: 'Dairy',
    unit: 'tub (32 oz)',
    overrideCategory: 'yogurt',
    tags: ['Low-GI', 'No-Cook'],
    lockedBrand: true,
    note: '0% fat, 0g added sugar, 15g protein per serving',
    stores: {
      hannaford: {
        primary: 'Oikos Triple Zero Plain/Vanilla Nonfat Greek Yogurt (32 oz tub or 4×5.3 oz cups)',
        storeBrandAlt: 'Oikos Triple Zero Nonfat Greek Yogurt (locked default)',
        backup: 'Chobani Zero Sugar Nonfat Greek Yogurt or Fage Total 0%',
      },
      market_basket: {
        primary: 'Oikos Triple Zero Plain/Vanilla Nonfat Greek Yogurt (32 oz tub or 4×5.3 oz cups)',
        storeBrandAlt: 'Oikos Triple Zero Nonfat Greek Yogurt (locked default)',
        backup: 'Chobani Zero Sugar Nonfat Greek Yogurt or Fage Total 0%',
      },
      walmart: {
        primary: 'Oikos Triple Zero Plain/Vanilla Nonfat Greek Yogurt (32 oz tub or 4×5.3 oz cups)',
        storeBrandAlt: 'Oikos Triple Zero Nonfat Greek Yogurt (locked default)',
        backup: 'Chobani Zero Sugar Nonfat Greek Yogurt or Fage Total 0%',
      },
      any: {
        primary: 'Oikos Triple Zero Plain/Vanilla Nonfat Greek Yogurt (32 oz tub or 4×5.3 oz cups)',
        storeBrandAlt: 'Oikos Triple Zero Nonfat Greek Yogurt (locked default)',
        backup: 'Chobani Zero Sugar Nonfat Greek Yogurt or Fage Total 0%',
      },
    },
  },
  almond_milk: {
    id: 'almond_milk',
    name: 'Unsweetened Almond Milk',
    aisle: 'Dairy',
    unit: 'carton (64 oz)',
    tags: ['Low-GI', 'No-Cook'],
    note: '0g added sugar, unsweetened original or vanilla',
    stores: {
      hannaford: {
        primary: "Nature's Promise Unsweetened Almondmilk (64 oz)",
        national: 'Almond Breeze Unsweetened Original (64 oz)',
        backup: 'Silk Unsweetened Almondmilk (64 oz)',
      },
      market_basket: {
        primary: 'Market Basket Unsweetened Almond Milk (64 oz)',
        national: 'Almond Breeze Unsweetened Original (64 oz)',
        backup: 'Silk Unsweetened Almondmilk (64 oz)',
      },
      walmart: {
        primary: 'Great Value Unsweetened Original Almondmilk (64 oz)',
        national: 'Almond Breeze Unsweetened Original (64 oz)',
        backup: 'Silk Unsweetened Almondmilk (64 oz)',
      },
      any: {
        primary: 'Unsweetened Original Almond Milk (64 oz)',
        national: 'Almond Breeze Unsweetened Original (64 oz)',
        backup: 'Silk Unsweetened Almondmilk (64 oz)',
      },
    },
  },
  hummus: {
    id: 'hummus',
    name: 'Classic Hummus (EVOO-based)',
    aisle: 'Poultry/Deli',
    unit: 'tub (10 oz)',
    tags: ['Low-GI', 'High Soluble Fiber', 'No-Cook'],
    note: 'Chickpea + tahini base; check <2g saturated fat per serving',
    stores: {
      hannaford: {
        primary: 'Taste of Inspirations Classic Hummus (10 oz)',
        national: 'Sabra Classic Hummus (10 oz)',
        backup: "Nature's Promise Organic Classic Hummus (10 oz)",
      },
      market_basket: {
        primary: 'Market Basket Classic Hummus (10 oz)',
        national: 'Sabra Classic Hummus (10 oz)',
        backup: 'Cedar’s Classic Original Hummus (10 oz)',
      },
      walmart: {
        primary: 'Marketside Classic Hummus (10 oz)',
        national: 'Sabra Classic Hummus (10 oz)',
        backup: 'bettergoods Classic Hummus or Great Value Original Hummus',
      },
      any: {
        primary: 'Classic Chickpea Hummus (10 oz)',
        national: 'Sabra Classic Hummus (10 oz)',
        backup: "Cedar's Classic Hummus (10 oz)",
      },
    },
  },
  chicken_breast: {
    id: 'chicken_breast',
    name: 'Boneless Skinless Chicken Breasts',
    aisle: 'Poultry/Deli',
    unit: 'lb',
    tags: ['Low-GI', 'Batch-Prep'],
    note: 'Lean protein for Sunday Batch-Prep #1',
    stores: {
      hannaford: {
        primary: "Nature's Promise Free-From Boneless Skinless Chicken Breast",
        national: 'Perdue Fresh Boneless Skinless Chicken Breast',
        backup: 'Hannaford Fresh Boneless Skinless Chicken Breast',
      },
      market_basket: {
        primary: 'Market Basket Fresh Boneless Skinless Chicken Breast',
        national: 'Perdue Fresh Boneless Skinless Chicken Breast',
        backup: 'Bell & Evans Air-Chilled Chicken Breast',
      },
      walmart: {
        primary: 'Great Value / Marketside Boneless Skinless Chicken Breast',
        national: 'Perdue Fresh Boneless Skinless Chicken Breast',
        backup: 'Tyson Fresh Boneless Skinless Chicken Breast',
      },
      any: {
        primary: 'Boneless Skinless Chicken Breasts (fresh)',
        national: 'Perdue Boneless Skinless Chicken Breast',
        backup: 'Store Brand Chicken Breast Tenders',
      },
    },
  },
  rotisserie_chicken: {
    id: 'rotisserie_chicken',
    name: 'Plain Rotisserie Chicken (remove skin)',
    aisle: 'Poultry/Deli',
    unit: 'whole bird',
    tags: ['Low-GI', 'No-Cook'],
    note: 'Discard skin before eating to minimize saturated fat',
    stores: {
      hannaford: {
        primary: 'Hannaford Plain Roasted Rotisserie Chicken',
        national: 'Hannaford Low-Seasoned Rotisserie Chicken',
        backup: "Nature's Promise Organic Rotisserie Chicken",
      },
      market_basket: {
        primary: 'Market Basket Plain Rotisserie Chicken',
        national: 'Market Basket Deli Oven-Roasted Chicken',
        backup: 'Perdue Short Cuts Carved Chicken Breast',
      },
      walmart: {
        primary: 'Marketside Traditional Rotisserie Chicken',
        national: 'Marketside Plain/Traditional Rotisserie Chicken',
        backup: 'Tyson Grilled & Ready Chicken Breast Strips',
      },
      any: {
        primary: 'Plain Unflavored Rotisserie Chicken (remove skin)',
        national: 'Plain Rotisserie Chicken',
        backup: 'Pre-cooked Plain Grilled Chicken Breast Strips',
      },
    },
  },
  turkey_slices: {
    id: 'turkey_slices',
    name: 'Low-Sodium Oven-Roasted Turkey Breast',
    aisle: 'Poultry/Deli',
    unit: 'pkg (8 oz)',
    tags: ['Low-GI', 'No-Cook'],
    note: 'No nitrates/nitrites, reduced sodium deli slice',
    stores: {
      hannaford: {
        primary: "Nature's Promise Low Sodium Oven Roasted Turkey Breast",
        national: 'Boar’s Head Low Sodium Ovengold Turkey',
        backup: 'Hannaford Taste of Inspirations Low Sodium Turkey',
      },
      market_basket: {
        primary: 'Market Basket Low Sodium Oven Roasted Turkey Breast',
        national: 'Boar’s Head Lower Sodium Turkey Breast',
        backup: 'Applegate Naturals Roasted Turkey Breast',
      },
      walmart: {
        primary: 'Great Value / Marketside Lower Sodium Turkey Breast',
        national: 'Applegate Naturals Oven Roasted Turkey',
        backup: 'Oscar Mayer Deli Fresh Lower Sodium Turkey',
      },
      any: {
        primary: 'Low-Sodium Oven-Roasted Turkey Breast (deli)',
        national: 'Applegate Naturals Oven Roasted Turkey',
        backup: 'Boar’s Head Low Sodium Turkey Breast',
      },
    },
  },
  berries_fresh: {
    id: 'berries_fresh',
    name: 'Mixed Berries (blueberries & raspberries)',
    aisle: 'Produce',
    unit: 'pint/container',
    tags: ['Low-GI', 'High Soluble Fiber', 'No-Cook'],
    note: 'Low-glycemic fruit rich in polyphenols & fiber',
    stores: {
      hannaford: {
        primary: "Nature's Promise Fresh Blueberries / Raspberries",
        national: "Driscoll's Fresh Blueberries & Raspberries",
        backup: 'Hannaford Fresh Blueberries or Strawberries',
      },
      market_basket: {
        primary: 'Market Basket Fresh Blueberries & Raspberries',
        national: "Driscoll's Fresh Blueberries & Raspberries",
        backup: 'Fresh Blackberries or Strawberries',
      },
      walmart: {
        primary: 'Marketside Fresh Blueberries & Raspberries',
        national: "Driscoll's Fresh Blueberries & Raspberries",
        backup: 'Great Value Organic Frozen Mixed Berries',
      },
      any: {
        primary: 'Fresh Blueberries & Raspberries',
        national: "Driscoll's Berries",
        backup: 'Unsweetened Frozen Mixed Berries',
      },
    },
  },
  berries_frozen: {
    id: 'berries_frozen',
    name: 'Frozen Unsweetened Mixed Berries',
    aisle: 'Frozen',
    unit: 'bag (16 oz)',
    tags: ['Low-GI', 'High Soluble Fiber', 'No-Cook'],
    note: 'No added sugar; great for overnight oats',
    stores: {
      hannaford: {
        primary: 'Hannaford Mixed Berries (no sugar added, 16 oz)',
        national: "Wyman's Triple Berry (15 oz)",
        backup: "Nature's Promise Organic Mixed Berries (16 oz)",
      },
      market_basket: {
        primary: 'Market Basket Mixed Berries (16 oz)',
        national: "Wyman's Triple Berry (15 oz)",
        backup: 'Market Basket Wild Blueberries (16 oz)',
      },
      walmart: {
        primary: 'Great Value Frozen Mixed Berries (16 oz)',
        national: "Wyman's Wild Blueberries",
        backup: 'bettergoods Organic Triple Berry Blend',
      },
      any: {
        primary: 'Unsweetened Frozen Mixed Berries (16 oz)',
        national: "Wyman's Triple Berry",
        backup: 'Frozen Wild Blueberries (no sugar added)',
      },
    },
  },
  bagged_greens: {
    id: 'bagged_greens',
    name: 'Bagged Mixed Greens / Arugula & Spinach',
    aisle: 'Produce',
    unit: 'clamshell (5–10 oz)',
    tags: ['Low-GI', 'No-Cook'],
    note: 'Pre-washed for 5-minute no-cook bowls',
    stores: {
      hannaford: {
        primary: "Nature's Promise Organic Spring Mix / Baby Spinach (10 oz)",
        national: 'Earthbound Farm Organic Spring Mix',
        backup: 'Hannaford Baby Spinach & Arugula Blend',
      },
      market_basket: {
        primary: 'Market Basket Triple-Washed Spring Mix & Baby Spinach',
        national: 'Earthbound Farm Organic Spring Mix',
        backup: 'Olivia’s Organics Baby Arugula / Spinach',
      },
      walmart: {
        primary: 'Marketside Organic Spring Mix & Baby Spinach',
        national: 'Taylor Farms Organic Baby Spinach',
        backup: 'Marketside Baby Arugula (5 oz)',
      },
      any: {
        primary: 'Pre-Washed Mixed Greens / Baby Spinach (10 oz)',
        national: 'Earthbound Farm Organic Spring Mix',
        backup: 'Baby Arugula (5 oz)',
      },
    },
  },
  baby_spinach: {
    id: 'baby_spinach',
    name: 'Fresh Baby Spinach',
    aisle: 'Produce',
    unit: 'bag (5 oz)',
    tags: ['Low-GI', 'High Soluble Fiber'],
    note: 'For lentil stew & wraps',
    stores: {
      hannaford: {
        primary: "Nature's Promise Organic Baby Spinach (5 oz)",
        national: 'Earthbound Farm Baby Spinach',
        backup: 'Hannaford Pre-Washed Baby Spinach',
      },
      market_basket: {
        primary: 'Market Basket Fresh Baby Spinach (5 oz)',
        national: 'Earthbound Farm Baby Spinach',
        backup: 'Olivia’s Organics Baby Spinach',
      },
      walmart: {
        primary: 'Marketside Baby Spinach (5 oz)',
        national: 'Taylor Farms Baby Spinach',
        backup: 'Great Value Frozen Chopped Spinach (no sauce)',
      },
      any: {
        primary: 'Fresh Baby Spinach (5 oz)',
        national: 'Earthbound Farm Baby Spinach',
        backup: 'Frozen Plain Chopped Spinach',
      },
    },
  },
  cucumber: {
    id: 'cucumber',
    name: 'English Cucumber',
    aisle: 'Produce',
    unit: 'each',
    tags: ['Low-GI', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford English Seedless Cucumber', national: 'Fresh English Cucumber', backup: 'Mini Persian Cucumbers (bag)' },
      market_basket: { primary: 'Market Basket English Cucumber', national: 'Fresh English Cucumber', backup: 'Mini Cucumbers (16 oz bag)' },
      walmart: { primary: 'Fresh English Seedless Cucumber', national: 'Fresh English Cucumber', backup: 'Marketside Mini Cucumbers' },
      any: { primary: 'English Seedless Cucumber', national: 'English Cucumber', backup: 'Mini Persian Cucumbers' },
    },
  },
  cherry_tomatoes: {
    id: 'cherry_tomatoes',
    name: 'Cherry or Grape Tomatoes',
    aisle: 'Produce',
    unit: 'pint (10 oz)',
    tags: ['Low-GI', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford Sweet Grape/Cherry Tomatoes (10 oz)', national: 'NatureSweet Cherubs', backup: "Nature's Promise Organic Grape Tomatoes" },
      market_basket: { primary: 'Market Basket Cherry/Grape Tomatoes (10 oz)', national: 'NatureSweet Cherubs', backup: 'Fresh Campari Tomatoes' },
      walmart: { primary: 'Marketside Cherry/Grape Tomatoes (10 oz)', national: 'NatureSweet Cherubs', backup: 'Fresh Roma Tomatoes' },
      any: { primary: 'Cherry or Grape Tomatoes (10 oz)', national: 'NatureSweet Cherubs', backup: 'Plum/Roma Tomatoes' },
    },
  },
  broccoli: {
    id: 'broccoli',
    name: 'Broccoli Florets',
    aisle: 'Produce',
    unit: 'bag (12 oz)',
    tags: ['Low-GI', 'High Soluble Fiber', 'Batch-Prep'],
    stores: {
      hannaford: { primary: 'Hannaford Pre-Cut Broccoli Florets (12 oz)', national: 'Mann’s Broccoli Florets', backup: 'Hannaford Frozen Broccoli Florets (steamable)' },
      market_basket: { primary: 'Market Basket Broccoli Florets (12 oz)', national: 'Fresh Broccoli Crowns', backup: 'Market Basket Frozen Broccoli Florets' },
      walmart: { primary: 'Marketside Broccoli Florets (12 oz)', national: 'Fresh Broccoli Crowns', backup: 'Great Value Frozen Broccoli Florets' },
      any: { primary: 'Pre-Cut Broccoli Florets (12 oz)', national: 'Fresh Broccoli Crowns', backup: 'Frozen Broccoli Florets' },
    },
  },
  lemons: {
    id: 'lemons',
    name: 'Fresh Lemons',
    aisle: 'Produce',
    unit: 'each',
    tags: ['Low-GI', 'No-Cook'],
    note: 'Brightens bowls without added sodium',
    stores: {
      hannaford: { primary: 'Hannaford Fresh Lemons', national: 'Sunkist Lemons', backup: "Nature's Promise Organic 100% Lemon Juice" },
      market_basket: { primary: 'Market Basket Fresh Lemons', national: 'Sunkist Lemons', backup: 'ReaLemon 100% Lemon Juice' },
      walmart: { primary: 'Fresh Lemons (single or 2 lb bag)', national: 'Sunkist Lemons', backup: 'Great Value 100% Lemon Juice' },
      any: { primary: 'Fresh Lemons', national: 'Sunkist Lemons', backup: '100% Bottled Lemon Juice' },
    },
  },
  avocado: {
    id: 'avocado',
    name: 'Ripe Hass Avocado',
    aisle: 'Produce',
    unit: 'each',
    tags: ['Low-GI', 'LDL-Lowering', 'High Soluble Fiber', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford Hass Avocado', national: 'Avocados From Mexico', backup: 'Taste of Inspirations Single-Serve Plain Guacamole' },
      market_basket: { primary: 'Market Basket Hass Avocado', national: 'Avocados From Mexico', backup: 'Wholly Avocado Smashed Minis (plain)' },
      walmart: { primary: 'Fresh Hass Avocado', national: 'Avocados From Mexico', backup: 'Wholly Avocado Minis (plain)' },
      any: { primary: 'Hass Avocado', national: 'Avocados From Mexico', backup: 'Plain Smashed Avocado Mini Cups' },
    },
  },
  baby_carrots: {
    id: 'baby_carrots',
    name: 'Baby Carrots',
    aisle: 'Produce',
    unit: 'bag (16 oz)',
    tags: ['Low-GI', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford Baby-Cut Carrots (16 oz)', national: 'Bolthouse Farms Baby Carrots', backup: "Nature's Promise Organic Baby Carrots" },
      market_basket: { primary: 'Market Basket Baby Carrots (16 oz)', national: 'Bolthouse Farms Baby Carrots', backup: 'Celery Sticks (snack pack)' },
      walmart: { primary: 'Marketside Baby Carrots (16 oz)', national: 'Grimmway Farms Baby Carrots', backup: 'Marketside Celery Sticks' },
      any: { primary: 'Baby-Cut Carrots (16 oz)', national: 'Bolthouse Farms Baby Carrots', backup: 'Fresh Celery Sticks' },
    },
  },
  bell_pepper: {
    id: 'bell_pepper',
    name: 'Bell Peppers (red/yellow)',
    aisle: 'Produce',
    unit: 'each',
    tags: ['Low-GI', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford Red or Yellow Bell Pepper', national: 'Sweet Bell Pepper', backup: 'Mini Sweet Peppers (16 oz bag)' },
      market_basket: { primary: 'Market Basket Red/Yellow Bell Pepper', national: 'Sweet Bell Pepper', backup: 'Mini Sweet Peppers bag' },
      walmart: { primary: 'Fresh Red/Yellow Bell Pepper', national: 'Sweet Bell Pepper', backup: 'Marketside Mini Sweet Peppers' },
      any: { primary: 'Red or Yellow Bell Pepper', national: 'Sweet Bell Pepper', backup: 'Mini Sweet Peppers' },
    },
  },
  chickpeas: {
    id: 'chickpeas',
    name: 'Low-Sodium Canned Chickpeas (Garbanzo)',
    aisle: 'Pantry/Canned',
    unit: 'can (15 oz)',
    tags: ['Low-GI', 'LDL-Lowering', 'High Soluble Fiber', 'No-Cook'],
    note: 'Rinse & drain well to reduce sodium by ~40%',
    stores: {
      hannaford: { primary: 'Hannaford Low Sodium Chickpeas (15.5 oz)', national: 'Goya Low Sodium Chick Peas', backup: "Nature's Promise Organic Garbanzo Beans (no salt added)" },
      market_basket: { primary: 'Market Basket Garbanzo Beans (Low Sodium, 15.5 oz)', national: 'Goya Low Sodium Chick Peas', backup: 'Bush’s Best Reduced Sodium Garbanzo Beans' },
      walmart: { primary: 'Great Value No Salt Added Chickpeas (15 oz)', national: 'Bush’s Best Reduced Sodium Chickpeas', backup: 'Goya Low Sodium Chick Peas' },
      any: { primary: 'Low-Sodium Canned Chickpeas (15 oz)', national: 'Bush’s Best Reduced Sodium Chickpeas', backup: 'Goya Low Sodium Chick Peas' },
    },
  },
  cannellini_beans: {
    id: 'cannellini_beans',
    name: 'Low-Sodium Canned Cannellini (White) Beans',
    aisle: 'Pantry/Canned',
    unit: 'can (15 oz)',
    tags: ['Low-GI', 'LDL-Lowering', 'High Soluble Fiber', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford No Salt Added Cannellini Beans (15.5 oz)', national: 'Bush’s Best Reduced Sodium Cannellini', backup: "Nature's Promise Organic White Kidney Beans" },
      market_basket: { primary: 'Market Basket Cannellini Beans (15.5 oz)', national: 'Goya Low Sodium Cannellini Beans', backup: 'Progresso Low Sodium Cannellini Beans' },
      walmart: { primary: 'Great Value No Salt Added Cannellini Beans (15 oz)', national: 'Bush’s Best Reduced Sodium Cannellini', backup: 'bettergoods Organic Cannellini Beans' },
      any: { primary: 'Low-Sodium Cannellini / White Beans (15 oz)', national: 'Bush’s Best Reduced Sodium Cannellini', backup: 'Great Northern White Beans (low sodium)' },
    },
  },
  tuna_chunk_light: {
    id: 'tuna_chunk_light',
    name: 'Chunk Light Tuna (in water or EVOO)',
    aisle: 'Pantry/Canned',
    unit: 'can/pouch (5 oz)',
    overrideCategory: 'tuna',
    tags: ['Low-GI', 'No-Cook'],
    note: 'Tuna-only seafood rule: lower-mercury chunk light, 2–3×/week max',
    stores: {
      hannaford: { primary: 'Hannaford Chunk Light Tuna in Water (5 oz)', national: 'StarKist Chunk Light Tuna in Water', backup: 'Wild Planet Skipjack / Tonnino Tuna in EVOO' },
      market_basket: { primary: 'Market Basket Chunk Light Tuna in Water (5 oz)', national: 'StarKist Chunk Light Tuna in Water', backup: 'Bumble Bee Chunk Light in Olive Oil' },
      walmart: { primary: 'Great Value Chunk Light Tuna in Water (5 oz)', national: 'StarKist Chunk Light Tuna (pouch or can)', backup: 'Bumble Bee Chunk Light in Olive Oil' },
      any: { primary: 'Chunk Light Tuna in Water or EVOO (5 oz)', national: 'StarKist Chunk Light Tuna', backup: 'Wild Planet Skipjack Tuna' },
    },
  },
  lentils_dry: {
    id: 'lentils_dry',
    name: 'Dry Brown or Green Lentils',
    aisle: 'Pantry/Canned',
    unit: 'bag (16 oz)',
    tags: ['Low-GI', 'LDL-Lowering', 'High Soluble Fiber', 'Batch-Prep'],
    stores: {
      hannaford: { primary: 'Hannaford Brown or Green Lentils (16 oz)', national: 'Goya Lentils (16 oz)', backup: "Nature's Promise Organic Green Lentils" },
      market_basket: { primary: 'Market Basket Dry Lentils (16 oz)', national: 'Goya Brown Lentils (16 oz)', backup: 'Steamed Ready-to-Eat Lentils (produce aisle)' },
      walmart: { primary: 'Great Value Dry Lentils (16 oz)', national: 'Goya Lentils (16 oz)', backup: 'bettergoods Steamed Lentils pouch' },
      any: { primary: 'Dry Brown or Green Lentils (16 oz)', national: 'Goya Lentils', backup: 'Pre-cooked Steamed Lentils pouch' },
    },
  },
  diced_tomatoes: {
    id: 'diced_tomatoes',
    name: 'No-Salt-Added Diced Tomatoes',
    aisle: 'Pantry/Canned',
    unit: 'can (14.5 oz)',
    tags: ['Low-GI', 'Batch-Prep'],
    stores: {
      hannaford: { primary: 'Hannaford No Salt Added Diced Tomatoes (14.5 oz)', national: 'Muir Glen Organic No Salt Added', backup: 'Hunt’s No Salt Added Diced Tomatoes' },
      market_basket: { primary: 'Market Basket No Salt Added Diced Tomatoes (14.5 oz)', national: 'Hunt’s No Salt Added Diced Tomatoes', backup: 'Tuttorosso No Salt Added Diced Tomatoes' },
      walmart: { primary: 'Great Value No Salt Added Diced Tomatoes (14.5 oz)', national: 'Hunt’s No Salt Added Diced Tomatoes', backup: 'Muir Glen No Salt Added Fire Roasted' },
      any: { primary: 'No-Salt-Added Diced Tomatoes (14.5 oz)', national: 'Hunt’s No Salt Added', backup: 'Muir Glen No Salt Added' },
    },
  },
  low_sodium_broth: {
    id: 'low_sodium_broth',
    name: 'Low-Sodium Vegetable Broth',
    aisle: 'Pantry/Canned',
    unit: 'carton (32 oz)',
    tags: ['Low-GI', 'Batch-Prep'],
    stores: {
      hannaford: { primary: "Nature's Promise Low Sodium Vegetable Broth (32 oz)", national: 'Swanson Low Sodium Veg Broth', backup: 'Hannaford 50% Less Sodium Chicken Broth' },
      market_basket: { primary: 'Market Basket Low Sodium Vegetable Broth (32 oz)', national: 'Swanson Low Sodium Veg Broth', backup: 'Pacific Foods Low Sodium Veg Broth' },
      walmart: { primary: 'Great Value Low Sodium Vegetable Broth (32 oz)', national: 'Swanson Low Sodium Veg Broth', backup: 'Pacific Foods Organic Low Sodium Veg Broth' },
      any: { primary: 'Low-Sodium Vegetable Broth (32 oz)', national: 'Swanson Low Sodium Veg Broth', backup: 'Pacific Foods Low Sodium Broth' },
    },
  },
  quinoa: {
    id: 'quinoa',
    name: 'Dry Quinoa',
    aisle: 'Pantry/Canned',
    unit: 'bag (12–16 oz)',
    tags: ['Low-GI', 'High Soluble Fiber', 'Batch-Prep'],
    stores: {
      hannaford: { primary: "Nature's Promise Tri-Color or White Quinoa (12 oz)", national: 'Ancient Harvest Quinoa', backup: 'Seeds of Change Quinoa Pouch (90-sec)' },
      market_basket: { primary: 'Market Basket White Quinoa (16 oz)', national: 'Goya Quinoa', backup: 'Seeds of Change Quinoa Pouch' },
      walmart: { primary: 'Great Value White or Tri-Color Quinoa (16 oz)', national: 'Ancient Harvest Quinoa', backup: 'bettergoods Ready Quinoa Pouch' },
      any: { primary: 'Dry White or Tri-Color Quinoa (16 oz)', national: 'Ancient Harvest Quinoa', backup: '90-sec Microwavable Quinoa Pouch' },
    },
  },
  rolled_oats: {
    id: 'rolled_oats',
    name: 'Old-Fashioned Rolled Oats',
    aisle: 'Pantry/Canned',
    unit: 'canister (18–42 oz)',
    tags: ['Low-GI', 'LDL-Lowering', 'High Soluble Fiber', 'No-Cook'],
    note: 'High beta-glucan soluble fiber for LDL cholesterol reduction',
    stores: {
      hannaford: { primary: 'Hannaford Old Fashioned Oats (42 oz)', national: 'Quaker Old Fashioned Oats', backup: "Nature's Promise Organic Rolled Oats" },
      market_basket: { primary: 'Market Basket Old Fashioned Oats (42 oz)', national: 'Quaker Old Fashioned Oats', backup: 'Bob’s Red Mill Old Fashioned Rolled Oats' },
      walmart: { primary: 'Great Value Old Fashioned Oats (42 oz)', national: 'Quaker Old Fashioned Oats', backup: 'Bob’s Red Mill Rolled Oats' },
      any: { primary: 'Old-Fashioned Rolled Oats (42 oz)', national: 'Quaker Old Fashioned Oats', backup: 'Bob’s Red Mill Rolled Oats' },
    },
  },
  evoo: {
    id: 'evoo',
    name: 'Extra Virgin Olive Oil (EVOO)',
    aisle: 'Pantry/Canned',
    unit: 'bottle (16.9–25 oz)',
    overrideCategory: 'olive_oil',
    tags: ['LDL-Lowering', 'No-Cook'],
    note: 'Primary heart-healthy monounsaturated fat',
    stores: {
      hannaford: { primary: 'Taste of Inspirations Extra Virgin Olive Oil', national: 'California Olive Ranch EVOO', backup: "Nature's Promise Organic EVOO" },
      market_basket: { primary: 'Market Basket Extra Virgin Olive Oil', national: 'California Olive Ranch EVOO', backup: 'Bertolli / Filippo Berio EVOO' },
      walmart: { primary: 'Great Value / bettergoods Extra Virgin Olive Oil', national: 'California Olive Ranch EVOO', backup: 'Pompeian Smooth EVOO' },
      any: { primary: 'Extra Virgin Olive Oil (dark bottle)', national: 'California Olive Ranch EVOO', backup: 'Pompeian Smooth EVOO' },
    },
  },
  red_wine_vinegar: {
    id: 'red_wine_vinegar',
    name: 'Red Wine Vinegar',
    aisle: 'Pantry/Canned',
    unit: 'bottle (12 oz)',
    tags: ['Low-GI', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford Red Wine Vinegar (12.7 oz)', national: 'Pompeian Red Wine Vinegar', backup: 'Taste of Inspirations Balsamic Vinegar' },
      market_basket: { primary: 'Market Basket Red Wine Vinegar (12 oz)', national: 'Pompeian Red Wine Vinegar', backup: 'Colavita Red Wine Vinegar' },
      walmart: { primary: 'Great Value Red Wine Vinegar (12.7 oz)', national: 'Pompeian Red Wine Vinegar', backup: 'Bragg Organic Apple Cider Vinegar' },
      any: { primary: 'Red Wine Vinegar (12 oz)', national: 'Pompeian Red Wine Vinegar', backup: 'Apple Cider Vinegar' },
    },
  },
  olives: {
    id: 'olives',
    name: 'Pitted Kalamata or Mediterranean Olives',
    aisle: 'Pantry/Canned',
    unit: 'jar (6–10 oz)',
    tags: ['Low-GI', 'LDL-Lowering', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Taste of Inspirations Pitted Kalamata Olives', national: 'Mezzetta Pitted Kalamata Olives', backup: 'Pearls Olives to Go Cups' },
      market_basket: { primary: 'Market Basket Pitted Kalamata Olives', national: 'Mezzetta Pitted Kalamata Olives', backup: 'Lindsay Pitted Ripe Olives' },
      walmart: { primary: 'Great Value Pitted Kalamata Olives', national: 'Mezzetta Pitted Kalamata Olives', backup: 'Pearls Olives to Go Cups' },
      any: { primary: 'Pitted Kalamata Olives (jar)', national: 'Mezzetta Kalamata Olives', backup: 'Pearls Olives to Go Cups' },
    },
  },
  roasted_red_peppers: {
    id: 'roasted_red_peppers',
    name: 'Jarred Roasted Red Peppers',
    aisle: 'Pantry/Canned',
    unit: 'jar (12 oz)',
    tags: ['Low-GI', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Taste of Inspirations Roasted Red Peppers', national: 'Mezzetta Roasted Bell Peppers', backup: 'Hannaford Roasted Red Peppers' },
      market_basket: { primary: 'Market Basket Roasted Red Peppers', national: 'Mezzetta Roasted Bell Peppers', backup: 'Cento Roasted Peppers' },
      walmart: { primary: 'Great Value Roasted Red Peppers', national: 'Mezzetta Roasted Bell Peppers', backup: 'DeLallo Roasted Red Peppers' },
      any: { primary: 'Jarred Roasted Red Peppers (12 oz)', national: 'Mezzetta Roasted Red Peppers', backup: 'Cento Roasted Peppers' },
    },
  },
  walnuts: {
    id: 'walnuts',
    name: 'Raw Unsalted Walnuts',
    aisle: 'Pantry/Canned',
    unit: 'bag (8–16 oz)',
    tags: ['Low-GI', 'LDL-Lowering', 'No-Cook'],
    note: 'Rich in plant-based Omega-3 (ALA)',
    stores: {
      hannaford: { primary: 'Hannaford Raw Walnut Halves & Pieces (unsalted)', national: 'Diamond of California Walnuts', backup: "Nature's Promise Organic Walnuts" },
      market_basket: { primary: 'Market Basket Raw Walnuts (unsalted)', national: 'Diamond of California Walnuts', backup: 'Planters Nutrition Heart Healthy Mix (unsalted)' },
      walmart: { primary: 'Great Value Walnut Halves & Pieces (unsalted)', national: 'Diamond of California Walnuts', backup: 'Fisher Chef’s Naturals Walnuts' },
      any: { primary: 'Raw Unsalted Walnut Halves & Pieces', national: 'Diamond of California Walnuts', backup: 'Raw Unsalted Pecans' },
    },
  },
  almonds: {
    id: 'almonds',
    name: 'Raw Unsalted Almonds (whole/sliced)',
    aisle: 'Pantry/Canned',
    unit: 'bag (8–16 oz)',
    tags: ['Low-GI', 'LDL-Lowering', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Hannaford Raw Unsalted Almonds / Sliced', national: 'Blue Diamond Whole Natural Almonds', backup: "Nature's Promise Organic Raw Almonds" },
      market_basket: { primary: 'Market Basket Raw Unsalted Almonds', national: 'Blue Diamond Whole Natural Almonds', backup: 'Sliced Natural Almonds' },
      walmart: { primary: 'Great Value Raw Whole/Sliced Almonds (unsalted)', national: 'Blue Diamond Whole Natural Almonds', backup: 'Wonderful Pistachios No Salt' },
      any: { primary: 'Raw Unsalted Almonds', national: 'Blue Diamond Whole Natural Almonds', backup: 'Unsalted Dry-Roasted Almonds' },
    },
  },
  whole_wheat_tortillas: {
    id: 'whole_wheat_tortillas',
    name: 'High-Fiber Whole-Wheat Tortillas',
    aisle: 'Pantry/Canned',
    unit: 'pack (8 ct)',
    overrideCategory: 'bread',
    tags: ['Low-GI', 'High Soluble Fiber', 'No-Cook'],
    note: 'Look for ≥5g fiber and 0g added sugar per wrap',
    stores: {
      hannaford: { primary: 'Hannaford 100% Whole Wheat Carb-Smart Wraps', national: 'Mission Carb Balance Whole Wheat Tortillas', backup: 'La Banderita Carb Counter Whole Wheat' },
      market_basket: { primary: 'Market Basket Whole Wheat Tortillas (high fiber)', national: 'Mission Carb Balance Whole Wheat Tortillas', backup: 'Toufayan Smart Pockets Whole Wheat' },
      walmart: { primary: 'Great Value Whole Wheat Tortillas', national: 'Mission Carb Balance Whole Wheat Tortillas', backup: 'Xtreme Wellness High Fiber Wraps' },
      any: { primary: 'High-Fiber Whole-Wheat Tortillas (8 ct)', national: 'Mission Carb Balance Whole Wheat', backup: 'Xtreme Wellness High Fiber Wraps' },
    },
  },
  sprouted_bread: {
    id: 'sprouted_bread',
    name: 'Thin-Sliced Whole-Grain / Sprouted Bread',
    aisle: 'Pantry/Canned',
    unit: 'loaf',
    overrideCategory: 'bread',
    tags: ['Low-GI', 'High Soluble Fiber', 'No-Cook'],
    stores: {
      hannaford: { primary: "Nature's Promise Thin-Sliced Sprouted/Seeded Bread", national: 'Ezekiel 4:9 Sprouted Whole Grain Bread', backup: "Dave's Killer Bread Thin-Sliced 21 Whole Grains" },
      market_basket: { primary: 'Market Basket 100% Whole Wheat Bread (thin)', national: "Dave's Killer Bread Thin-Sliced 21 Whole Grains", backup: 'Ezekiel 4:9 Sprouted Bread (freezer)' },
      walmart: { primary: 'bettergoods / Great Value 100% Whole Grain Bread', national: "Dave's Killer Bread Thin-Sliced 21 Whole Grains", backup: 'Ezekiel 4:9 Sprouted Bread (freezer)' },
      any: { primary: 'Thin-Sliced Whole-Grain / Sprouted Bread', national: "Dave's Killer Bread Thin-Sliced", backup: 'Ezekiel 4:9 Sprouted Grain Bread' },
    },
  },
  wasa_crispbread: {
    id: 'wasa_crispbread',
    name: 'Wasa Whole-Grain Crispbread',
    aisle: 'Pantry/Canned',
    unit: 'pack (9.7 oz)',
    overrideCategory: 'bread',
    tags: ['Low-GI', 'High Soluble Fiber', 'No-Cook'],
    stores: {
      hannaford: { primary: 'Wasa Whole Grain / Multi Grain Crispbread', national: 'Wasa Whole Grain Crispbread', backup: 'Finn Crisp Original Rye Crispbread' },
      market_basket: { primary: 'Wasa Whole Grain / Light Rye Crispbread', national: 'Wasa Whole Grain Crispbread', backup: 'GG Scandinavian Fiber Crispbread' },
      walmart: { primary: 'Wasa Multi Grain / Whole Grain Crispbread', national: 'Wasa Whole Grain Crispbread', backup: 'Ryvita Whole Grain Rye Crispbread' },
      any: { primary: 'Wasa Whole-Grain Crispbread', national: 'Wasa Whole Grain Crispbread', backup: 'Finn Crisp Rye Crispbread' },
    },
  },
  cinnamon: {
    id: 'cinnamon',
    name: 'Ground Cinnamon & Dried Oregano',
    aisle: 'Pantry/Canned',
    unit: 'jar',
    tags: ['Low-GI'],
    note: 'Check pantry before buying',
    stores: {
      hannaford: { primary: 'Hannaford Ground Cinnamon & Oregano', national: 'McCormick Ground Cinnamon', backup: "Nature's Promise Organic Cinnamon" },
      market_basket: { primary: 'Market Basket Ground Cinnamon & Oregano', national: 'McCormick Ground Cinnamon', backup: 'Badia Ground Cinnamon' },
      walmart: { primary: 'Great Value Ground Cinnamon & Oregano', national: 'McCormick Ground Cinnamon', backup: 'bettergoods Organic Cinnamon' },
      any: { primary: 'Ground Cinnamon & Dried Oregano', national: 'McCormick Spices', backup: 'Store Brand Spices' },
    },
  },
  psyllium_husk: {
    id: 'psyllium_husk',
    name: 'Plain Unflavored Psyllium Husk',
    aisle: 'Supplements',
    unit: 'canister (12 oz)',
    overrideCategory: 'supplements',
    tags: ['LDL-Lowering', 'High Soluble Fiber', 'Low-GI'],
    note: '0g added sugar! Plain powder or capsules only',
    stores: {
      hannaford: { primary: 'Hannaford Sugar-Free Plain Psyllium Husk Powder/Caps', national: 'NOW Foods Whole Psyllium Husks (unflavored)', backup: 'Metamucil Sugar-Free Unflavored / Premium Blend' },
      market_basket: { primary: 'Market Basket Plain Psyllium Husk Capsules/Powder', national: 'NOW Foods Psyllium Husk Powder', backup: 'Konsyl Original Daily Psyllium Fiber (no sugar)' },
      walmart: { primary: 'Equate Daily Fiber Sugar-Free Unflavored / Capsules', national: 'Konsyl Original Psyllium Fiber (unflavored)', backup: 'NOW Foods Psyllium Husk Powder' },
      any: { primary: 'Plain Unflavored Psyllium Husk (0g added sugar)', national: 'NOW Foods / Konsyl Plain Psyllium', backup: 'Plain Psyllium Husk Capsules' },
    },
  },
  chia_seeds: {
    id: 'chia_seeds',
    name: 'Chia Seeds',
    aisle: 'Supplements',
    unit: 'bag (12 oz)',
    overrideCategory: 'supplements',
    tags: ['Low-GI', 'LDL-Lowering', 'High Soluble Fiber', 'No-Cook'],
    note: 'Plant-based Omega-3s + soluble fiber',
    stores: {
      hannaford: { primary: "Nature's Promise Organic Chia Seeds (12 oz)", national: 'Spectrum Essentials Chia Seeds', backup: 'Bob’s Red Mill Chia Seeds' },
      market_basket: { primary: 'Market Basket Organic Chia Seeds (12 oz)', national: 'Bob’s Red Mill Chia Seeds', backup: 'BetterBody Foods Organic Chia Seeds' },
      walmart: { primary: 'Great Value / bettergoods Organic Chia Seeds (12 oz)', national: 'BetterBody Foods Organic Chia Seeds', backup: 'Bob’s Red Mill Chia Seeds' },
      any: { primary: 'Whole Chia Seeds (12 oz)', national: 'Bob’s Red Mill Chia Seeds', backup: 'BetterBody Foods Chia Seeds' },
    },
  },
  ground_flaxseed: {
    id: 'ground_flaxseed',
    name: 'Ground Flaxseed (Milled)',
    aisle: 'Supplements',
    unit: 'bag (14–16 oz)',
    overrideCategory: 'supplements',
    tags: ['Low-GI', 'LDL-Lowering', 'High Soluble Fiber', 'No-Cook'],
    note: 'Refrigerate after opening; milled absorbs better than whole',
    stores: {
      hannaford: { primary: "Nature's Promise Organic Ground Flaxseed (14 oz)", national: 'Bob’s Red Mill Golden Ground Flaxseed', backup: 'Spectrum Cold-Milled Ground Flaxseed' },
      market_basket: { primary: 'Market Basket Milled Flaxseed (16 oz)', national: 'Bob’s Red Mill Ground Flaxseed', backup: 'Spectrum Essentials Ground Flaxseed' },
      walmart: { primary: 'Great Value Organic Milled Flaxseed (16 oz)', national: 'Bob’s Red Mill Ground Flaxseed', backup: 'BetterBody Foods Organic Milled Flaxseed' },
      any: { primary: 'Milled / Ground Flaxseed (16 oz)', national: 'Bob’s Red Mill Ground Flaxseed', backup: 'Spectrum Ground Flaxseed' },
    },
  },
};

export function resolveStoreProduct(itemId, storeId, preferStoreBrands = true, brandOverrides = {}) {
  const item = CATALOG_ITEMS[itemId];
  if (!item) {
    return { primary: itemId, backup: 'Comparable low-sodium option', isCustomOverride: false, isLocked: false };
  }

  // Custom brand override wins unless yogurt is unchanged
  const overrideCat = item.overrideCategory;
  if (overrideCat && brandOverrides[overrideCat] && brandOverrides[overrideCat].trim()) {
    const storeEntry = item.stores[storeId] || item.stores.any;
    return {
      primary: `${brandOverrides[overrideCat].trim()} (${item.name})`,
      backup: storeEntry.backup || storeEntry.primary,
      isCustomOverride: true,
      isLocked: false,
    };
  }

  const storeEntry = item.stores[storeId] || item.stores.any;
  if (item.lockedBrand) {
    return {
      primary: storeEntry.primary,
      backup: storeEntry.backup,
      isCustomOverride: false,
      isLocked: true,
    };
  }

  const primary = preferStoreBrands ? storeEntry.primary : (storeEntry.national || storeEntry.primary);
  const backup = preferStoreBrands
    ? storeEntry.backup
    : (storeEntry.primary !== primary ? storeEntry.primary : storeEntry.backup);

  return {
    primary,
    backup,
    isCustomOverride: false,
    isLocked: false,
  };
}
