import { CATALOG_ITEMS, resolveStoreProduct } from '../data/stores.js';
import { checkExclusionViolation } from '../data/exclusions.js';

const CATALOG_KEYS = Object.keys(CATALOG_ITEMS);

/**
 * Resize/compress uploaded photo to base64 JPEG for fast mobile API calls.
 */
export function fileToResizedBase64(file, maxDim = 1024, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve({
          dataUrl,
          base64: dataUrl.split(',')[1],
          mimeType: 'image/jpeg',
        });
      };
      img.onerror = () => reject(new Error('Could not read the selected image.'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Failed to load image file.'));
    reader.readAsDataURL(file);
  });
}

function buildPrompt(mode) {
  const catalogSummary = CATALOG_KEYS.map((id) => `${id}: ${CATALOG_ITEMS[id].name}`).join('\n');
  if (mode === 'pantry') {
    return `You are a nutrition-focused pantry inventory scanner for a Mediterranean diet app.
Identify food items visible in this photo of a fridge, pantry, or countertop.
Match each recognized item to the closest catalog itemId below (or null if not in the catalog):
${catalogSummary}

Return ONLY valid JSON (no markdown fences) with this exact shape:
{
  "summary": "Brief 1-sentence summary of what was spotted",
  "items": [
    {
      "itemId": "catalog_id_or_null",
      "name": "Human-readable item name",
      "estimatedQty": 1,
      "unit": "can | tub | bottle | bag | each",
      "status": "e.g. Full / Half bottle / 2 cans"
    }
  ]
}`;
  }

  return `You are an in-store grocery label & cart scanner for a Mediterranean diet app tailored for Type 2 Diabetes (low-GI, low added sugar) and High LDL Cholesterol (low saturated fat).
Strict user exclusions:
- Tuna ONLY seafood (flag salmon, sardines, shrimp, cod, mackerel, trout, etc.)
- NO sweet potatoes/yams, NO okra, NO grapefruit (or grapefruit juice)

Match the scanned product to the closest catalog itemId below (or null if not in the catalog):
${catalogSummary}

Return ONLY valid JSON (no markdown fences) with this exact shape:
{
  "summary": "Brief 1-sentence summary of the scanned item",
  "productName": "Product brand & name",
  "packageSize": "e.g. 15.5 oz can",
  "quantityDetected": 1,
  "matchedItemId": "catalog_id_or_null",
  "warnings": [
    {
      "type": "exclusion | saturated_fat | added_sugar | sodium",
      "message": "Short warning if applicable",
      "swapItemId": "catalog_id_or_null"
    }
  ]
}`;
}

function safeParseJson(text) {
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  return JSON.parse(cleaned);
}

/**
 * Generates realistic demo responses when Demo/Mock Mode is enabled
 * so users can experience both scanner flows before adding an API key.
 */
export function runDemoScan(mode, storeId, preferStoreBrands, scenario = 'auto') {
  if (mode === 'pantry') {
    return {
      mode: 'pantry',
      isDemo: true,
      summary: 'Demo scan detected 3 staple items in your fridge & pantry.',
      items: [
        {
          itemId: 'chickpeas',
          name: 'Low-Sodium Canned Chickpeas',
          estimatedQty: 1,
          unit: 'can (15 oz)',
          status: '1 can on shelf',
        },
        {
          itemId: 'evoo',
          name: 'Extra Virgin Olive Oil',
          estimatedQty: 1,
          unit: 'bottle',
          status: 'About half bottle remaining',
        },
        {
          itemId: 'oikos_yogurt',
          name: 'Oikos Triple Zero Greek Yogurt',
          estimatedQty: 1,
          unit: 'tub (32 oz)',
          status: 'Nearly full tub',
        },
      ],
    };
  }

  // In-Store demo scenarios
  if (scenario === 'warning') {
    const lemonSwap = resolveStoreProduct('lemons', storeId, preferStoreBrands);
    return {
      mode: 'instore',
      isDemo: true,
      summary: 'Flagged an excluded item: 100% Ruby Red Grapefruit Juice.',
      productName: 'Ruby Red Grapefruit Juice (52 oz)',
      packageSize: '52 oz carafe',
      quantityDetected: 1,
      matchedItemId: null,
      warnings: [
        {
          type: 'exclusion',
          message: 'Excluded produce (grapefruit / grapefruit juice) & high natural sugar for A1C goals.',
          swapItemId: 'lemons',
          swapSuggestion: lemonSwap.primary,
        },
      ],
    };
  }

  if (scenario === 'partial') {
    return {
      mode: 'instore',
      isDemo: true,
      summary: 'Detected 1 can of low-sodium chickpeas (partial fulfillment if 2 needed).',
      productName: resolveStoreProduct('chickpeas', storeId, preferStoreBrands).primary,
      packageSize: '15.5 oz can',
      quantityDetected: 1,
      matchedItemId: 'chickpeas',
      warnings: [],
    };
  }

  return {
    mode: 'instore',
    isDemo: true,
    summary: 'Detected Oikos Triple Zero Greek Yogurt — 0% fat, 0g added sugar.',
    productName: 'Oikos Triple Zero Nonfat Greek Yogurt',
    packageSize: '32 oz tub',
    quantityDetected: 1,
    matchedItemId: 'oikos_yogurt',
    warnings: [],
  };
}

export async function analyzePhotoWithVision({
  mode,
  base64,
  mimeType,
  apiConfig,
  storeId,
  preferStoreBrands,
  demoScenario = 'partial',
}) {
  if (apiConfig.demoMode) {
    await new Promise((r) => setTimeout(r, 700));
    return runDemoScan(mode, storeId, preferStoreBrands, demoScenario);
  }

  const prompt = buildPrompt(mode);
  const provider = apiConfig.provider || 'gemini';

  if (provider === 'gemini') {
    const key = apiConfig.geminiApiKey?.trim();
    if (!key) {
      throw new Error('Add your Gemini API key in Settings or enable Demo/Mock Mode.');
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType: mimeType || 'image/jpeg',
                  data: base64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new Error(`Gemini API error (${response.status}): ${errText.slice(0, 140) || 'Check API key and network.'}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Gemini returned an empty response.');
    const parsed = safeParseJson(rawText);
    return enrichScanResult(parsed, mode, storeId, preferStoreBrands);
  }

  // OpenAI Vision API
  const key = apiConfig.openaiApiKey?.trim();
  if (!key) {
    throw new Error('Add your OpenAI API key in Settings or enable Demo/Mock Mode.');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType || 'image/jpeg'};base64,${base64}`,
              },
            },
          ],
        },
      ],
      max_tokens: 600,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`OpenAI API error (${response.status}): ${errText.slice(0, 140) || 'Check API key and network.'}`);
  }

  const data = await response.json();
  const rawText = data?.choices?.[0]?.message?.content;
  if (!rawText) throw new Error('OpenAI returned an empty response.');
  const parsed = safeParseJson(rawText);
  return enrichScanResult(parsed, mode, storeId, preferStoreBrands);
}

function enrichScanResult(parsed, mode, storeId, preferStoreBrands) {
  if (mode === 'pantry') {
    return {
      mode: 'pantry',
      isDemo: false,
      summary: parsed.summary || 'Pantry items identified.',
      items: Array.isArray(parsed.items)
        ? parsed.items.map((item) => ({
            itemId: CATALOG_ITEMS[item.itemId] ? item.itemId : null,
            name: item.name || 'Unknown item',
            estimatedQty: Math.max(0.25, Number(item.estimatedQty || 1)),
            unit: item.unit || 'item',
            status: item.status || 'In stock',
          }))
        : [],
    };
  }

  const warnings = Array.isArray(parsed.warnings) ? [...parsed.warnings] : [];
  const exclusionHit = checkExclusionViolation(parsed.productName || '');
  if (exclusionHit && !warnings.some((w) => w.type === 'exclusion')) {
    warnings.unshift({
      type: 'exclusion',
      message: `${exclusionHit.reason} (${exclusionHit.term})`,
      swapItemId: null,
    });
  }

  const enrichedWarnings = warnings.map((w) => {
    const swap = w.swapItemId && CATALOG_ITEMS[w.swapItemId]
      ? resolveStoreProduct(w.swapItemId, storeId, preferStoreBrands).primary
      : null;
    return { ...w, swapSuggestion: swap };
  });

  return {
    mode: 'instore',
    isDemo: false,
    summary: parsed.summary || 'Product scanned.',
    productName: parsed.productName || 'Scanned product',
    packageSize: parsed.packageSize || '',
    quantityDetected: Math.max(1, Math.round(Number(parsed.quantityDetected || 1))),
    matchedItemId: CATALOG_ITEMS[parsed.matchedItemId] ? parsed.matchedItemId : null,
    warnings: enrichedWarnings,
  };
}
