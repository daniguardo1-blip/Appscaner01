import { supabase } from './supabaseClient';
import { enrichProductData, saveEnrichedProduct } from './productEnrichment';

interface ProductData {
  product_name: string;
  brands: string;
  image_url: string;
  ingredients_text: string;
  nutriments: any;
  nutriscore_grade: string;
  categories?: string;
  protein?: number;
  fat?: number;
  fiber?: number;
  ash?: number;
  energy?: number;
  product_type?: string;
  is_veterinary_food?: boolean;
  is_snack?: boolean;
  data_confidence?: string;
}

interface ProductLookupResult {
  found: boolean;
  product?: ProductData;
  source?: string;
  debugInfo?: {
    supabaseUrl: string;
    barcodeOriginal: string;
    barcodeNormalized: string;
    rowsFound: number;
    queryError: string | null;
    fieldUsed: string;
    tableQueried: string;
    sampleRows: any[];
  };
}

function normalizeBarcode(barcode: string): string {
  if (!barcode || typeof barcode !== 'string') return '';
  return barcode.trim().replace(/\s+/g, '');
}

function isValidProduct(product: ProductData): boolean {
  return !!(product.product_name && product.product_name.trim().length > 0);
}

export async function lookupProduct(barcode: string): Promise<ProductLookupResult> {
  try {
    const barcodeOriginal = barcode;
    const normalizedBarcode = normalizeBarcode(barcode);

    console.log('═══════════════════════════════════════════════════════');
    console.log(`[PRODUCT_LOOKUP] 🔍 SCAN STARTED`);
    console.log(`[PRODUCT_LOOKUP] barcode_original="${barcodeOriginal}"`);
    console.log(`[PRODUCT_LOOKUP] barcode_normalized="${normalizedBarcode}"`);
    console.log('═══════════════════════════════════════════════════════');

    // 1. Check pet_food_products in REAL Supabase (runtime diagnostic)
    console.log('[PRODUCT_LOOKUP] Step 1: Querying pet_food_products (runtime diagnostic)...');
    const petFoodResult = await lookupPetFoodProductsRuntime(normalizedBarcode, barcodeOriginal);

    if (petFoodResult.found && petFoodResult.product && isValidProduct(petFoodResult.product)) {
      console.log('[PRODUCT_LOOKUP] ✅ MATCH FOUND in pet_food_products');
      console.log('═══════════════════════════════════════════════════════');
      return petFoodResult;
    }

    console.log('[PRODUCT_LOOKUP] ❌ NO MATCH in pet_food_products');
    console.log(`[PRODUCT_LOOKUP] Debug info:`, JSON.stringify(petFoodResult.debugInfo, null, 2));

    // 2. External APIs as fallback
    console.log('[PRODUCT_LOOKUP] Step 2: Trying external APIs...');
    let result: ProductLookupResult = {
      found: false,
      debugInfo: petFoodResult.debugInfo
    };

    // Try OpenPetFoodFacts
    console.log('[PRODUCT_LOOKUP] → OpenPetFoodFacts');
    const opffResult = await lookupOpenPetFoodFacts(normalizedBarcode);
    if (opffResult.found && opffResult.product && isValidProduct(opffResult.product)) {
      console.log('[PRODUCT_LOOKUP] ✅ MATCH in OpenPetFoodFacts');
      result = opffResult;
    } else {
      // Try OpenFoodFacts
      console.log('[PRODUCT_LOOKUP] → OpenFoodFacts');
      const offResult = await lookupOpenFoodFacts(normalizedBarcode);
      if (offResult.found && offResult.product && isValidProduct(offResult.product)) {
        console.log('[PRODUCT_LOOKUP] ✅ MATCH in OpenFoodFacts');
        result = offResult;
      } else {
        // Try Barcode Lookup API
        console.log('[PRODUCT_LOOKUP] → Barcode Lookup API');
        const blResult = await lookupBarcodeLookupAPI(normalizedBarcode);
        if (blResult.found && blResult.product && isValidProduct(blResult.product)) {
          console.log('[PRODUCT_LOOKUP] ✅ MATCH in Barcode Lookup API');
          result = blResult;
        } else {
          // Try UPCitemDB
          console.log('[PRODUCT_LOOKUP] → UPCitemDB');
          const upcResult = await lookupUPCItemDB(normalizedBarcode);
          if (upcResult.found && upcResult.product && isValidProduct(upcResult.product)) {
            console.log('[PRODUCT_LOOKUP] ✅ MATCH in UPCitemDB');
            result = upcResult;
          }
        }
      }
    }

    if (result.found && result.product) {
      console.log('[PRODUCT_LOOKUP] ✅ Enriching product from external API');
      const enrichedProduct = await enrichProductData(normalizedBarcode, result.product, result.source || 'unknown');
      await saveEnrichedProduct(normalizedBarcode, enrichedProduct, result.source || 'unknown');

      console.log('═══════════════════════════════════════════════════════');
      return {
        found: true,
        product: enrichedProduct,
        source: result.source,
        debugInfo: petFoodResult.debugInfo,
      };
    }

    console.log('[PRODUCT_LOOKUP] ❌ PRODUCT NOT FOUND ANYWHERE');
    console.log('═══════════════════════════════════════════════════════');
    return {
      found: false,
      debugInfo: petFoodResult.debugInfo
    };
  } catch (error) {
    console.error('[PRODUCT_LOOKUP] ❌ CRITICAL ERROR:', error);
    console.log('═══════════════════════════════════════════════════════');
    return { found: false };
  }
}

async function lookupPetFoodProductsRuntime(barcode: string, barcodeOriginal: string): Promise<ProductLookupResult> {
  const runtimeUrl = process.env.EXPO_PUBLIC_APP_SUPABASE_URL || 'UNKNOWN';

  const debugInfo = {
    supabaseUrl: runtimeUrl,
    barcodeOriginal,
    barcodeNormalized: barcode,
    rowsFound: 0,
    queryError: null as string | null,
    fieldUsed: 'ean_barcode',
    tableQueried: 'pet_food_products',
    sampleRows: [] as any[],
  };

  try {
    console.log(`[PRODUCT_LOOKUP] runtime_supabase_url=${runtimeUrl}`);
    console.log(`[PRODUCT_LOOKUP] table=pet_food_products`);
    console.log(`[PRODUCT_LOOKUP] field=ean_barcode`);
    console.log(`[PRODUCT_LOOKUP] barcode_original=${barcodeOriginal}`);
    console.log(`[PRODUCT_LOOKUP] barcode_normalized=${barcode}`);

    // Runtime diagnostic query: Get up to 5 rows to detect duplicates
    const { data, error, count } = await supabase
      .from('pet_food_products')
      .select('id, product_name, brand, ean_barcode', { count: 'exact' })
      .eq('ean_barcode', barcode)
      .limit(5);

    if (error) {
      console.error('[PRODUCT_LOOKUP] ❌ QUERY ERROR:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      debugInfo.queryError = `${error.code}: ${error.message}`;
      console.log(`[PRODUCT_LOOKUP] query_error=${debugInfo.queryError}`);

      if (error.code === 'PGRST205') {
        console.warn('[PRODUCT_LOOKUP] ⚠️  TABLE NOT FOUND (PGRST205)');
      } else if (error.code === 'PGRST204' || error.code === 'PGRST301') {
        console.warn('[PRODUCT_LOOKUP] ⚠️  COLUMN NOT FOUND');
      } else if (error.message.includes('permission') || error.message.includes('RLS')) {
        console.warn('[PRODUCT_LOOKUP] ⚠️  RLS/PERMISSION ISSUE');
      }

      return { found: false, debugInfo };
    }

    debugInfo.rowsFound = data?.length || 0;
    debugInfo.sampleRows = data || [];

    console.log(`[PRODUCT_LOOKUP] rows_found=${debugInfo.rowsFound}`);
    console.log(`[PRODUCT_LOOKUP] sample_rows=${JSON.stringify(debugInfo.sampleRows)}`);

    if (!data || data.length === 0) {
      console.log('[PRODUCT_LOOKUP] ⚠️  NO ROWS RETURNED');
      console.log('[PRODUCT_LOOKUP] Possible reasons:');
      console.log('  1. Barcode does not exist in database');
      console.log('  2. Barcode format mismatch (leading zeros, etc.)');
      console.log('  3. RLS blocking access');
      console.log('  4. Wrong project/table');
      return { found: false, debugInfo };
    }

    if (data.length > 1) {
      console.warn('[PRODUCT_LOOKUP] ⚠️  DUPLICATE ROWS:', data.length);
    }

    // Now fetch full data for the first match
    const { data: fullData, error: fullError } = await supabase
      .from('pet_food_products')
      .select('*')
      .eq('ean_barcode', barcode)
      .limit(1)
      .maybeSingle();

    if (fullError || !fullData) {
      console.error('[PRODUCT_LOOKUP] ❌ Error fetching full product data');
      return { found: false, debugInfo };
    }

    console.log(`[PRODUCT_LOOKUP] ✅ FULL PRODUCT DATA LOADED`);
    console.log(`[PRODUCT_LOOKUP] product_name="${fullData.product_name || 'NULL'}"`);
    console.log(`[PRODUCT_LOOKUP] brand="${fullData.brand || 'NULL'}"`);

    return {
      found: true,
      product: mapPetFoodProductToProductData(fullData),
      source: 'Pet Food Products',
      debugInfo,
    };
  } catch (error: any) {
    console.error('[PRODUCT_LOOKUP] ❌ EXCEPTION:', error);
    debugInfo.queryError = error.message || 'Unknown exception';
    console.log(`[PRODUCT_LOOKUP] query_error=${debugInfo.queryError}`);
    return { found: false, debugInfo };
  }
}

function mapPetFoodProductToProductData(data: any): ProductData {
  return {
    product_name: data.product_name || '',
    brands: data.brand || '',
    image_url: data.image_url || '',
    ingredients_text: data.ingredients || '',
    nutriments: {
      proteins: data.protein || 0,
      fat: data.fat || 0,
      carbohydrates: data.carbohydrates || 0,
      fiber: data.fiber || 0,
      ash: data.ash || 0,
      energy: data.energy || 0,
    },
    nutriscore_grade: data.nutriscore_grade || '',
    categories: data.categories || '',
    protein: data.protein || 0,
    fat: data.fat || 0,
    fiber: data.fiber || 0,
    ash: data.ash || 0,
    energy: data.energy || 0,
    product_type: data.animal_type || '',
    is_veterinary_food: data.is_veterinary_food || false,
    is_snack: data.is_snack || false,
    data_confidence: data.data_source || '',
  };
}

async function lookupOpenPetFoodFacts(barcode: string): Promise<ProductLookupResult> {
  try {
    console.log(`[PRODUCT_LOOKUP] 🌐 trying OpenPetFoodFacts barcode="${barcode}"`);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://world.openpetfoodfacts.org/api/v0/product/${barcode}.json`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.log(`[PRODUCT_LOOKUP] OpenPetFoodFacts no result (status=${response.status})`);
      return { found: false };
    }

    const result = await response.json();

    if (result.status === 1 && result.product) {
      console.log('[PRODUCT_LOOKUP] OpenPetFoodFacts success');
      return {
        found: true,
        product: {
          product_name: result.product.product_name || '',
          brands: result.product.brands || '',
          image_url: result.product.image_url || '',
          ingredients_text: result.product.ingredients_text || '',
          nutriments: result.product.nutriments || {},
          nutriscore_grade: result.product.nutriscore_grade || '',
          categories: result.product.categories || '',
        },
        source: 'OpenPetFoodFacts',
      };
    }

    console.log('[PRODUCT_LOOKUP] OpenPetFoodFacts no result');
    return { found: false };
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.warn('[PRODUCT_LOOKUP] OpenPetFoodFacts timeout');
    } else {
      console.warn('[PRODUCT_LOOKUP] OpenPetFoodFacts error:', error.message);
    }
    return { found: false };
  }
}

async function lookupOpenFoodFacts(barcode: string): Promise<ProductLookupResult> {
  try {
    console.log(`[PRODUCT_LOOKUP] 🌐 trying OpenFoodFacts barcode="${barcode}"`);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${barcode}.json`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.log(`[PRODUCT_LOOKUP] OpenFoodFacts no result (status=${response.status})`);
      return { found: false };
    }

    const result = await response.json();

    if (result.status === 1 && result.product) {
      console.log('[PRODUCT_LOOKUP] OpenFoodFacts success');
      return {
        found: true,
        product: {
          product_name: result.product.product_name || '',
          brands: result.product.brands || '',
          image_url: result.product.image_url || '',
          ingredients_text: result.product.ingredients_text || '',
          nutriments: result.product.nutriments || {},
          nutriscore_grade: result.product.nutriscore_grade || '',
          categories: result.product.categories || '',
        },
        source: 'OpenFoodFacts',
      };
    }

    console.log('[PRODUCT_LOOKUP] OpenFoodFacts no result');
    return { found: false };
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.warn('[PRODUCT_LOOKUP] OpenFoodFacts timeout');
    } else {
      console.warn('[PRODUCT_LOOKUP] OpenFoodFacts error:', error.message);
    }
    return { found: false };
  }
}

async function lookupBarcodeLookupAPI(barcode: string): Promise<ProductLookupResult> {
  try {
    console.log(`[PRODUCT_LOOKUP] 🌐 trying Barcode Lookup API barcode="${barcode}"`);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://api.barcodelookup.com/v3/products?barcode=${barcode}&formatted=y&key=trial`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.log(`[PRODUCT_LOOKUP] Barcode Lookup API no result (status=${response.status})`);
      return { found: false };
    }

    const result = await response.json();

    if (result.products && result.products.length > 0) {
      const product = result.products[0];
      console.log('[PRODUCT_LOOKUP] Barcode Lookup API success');
      return {
        found: true,
        product: {
          product_name: product.product_name || product.title || '',
          brands: product.brand || product.manufacturer || '',
          image_url: product.images && product.images.length > 0 ? product.images[0] : '',
          ingredients_text: product.description || '',
          nutriments: {},
          nutriscore_grade: '',
          categories: product.category || '',
        },
        source: 'Barcode Lookup API',
      };
    }

    console.log('[PRODUCT_LOOKUP] Barcode Lookup API no result');
    return { found: false };
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.warn('[PRODUCT_LOOKUP] Barcode Lookup API timeout');
    } else {
      console.warn('[PRODUCT_LOOKUP] Barcode Lookup API error:', error.message);
    }
    return { found: false };
  }
}

async function lookupUPCItemDB(barcode: string): Promise<ProductLookupResult> {
  try {
    console.log(`[PRODUCT_LOOKUP] 🌐 trying UPCitemDB barcode="${barcode}"`);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://api.upcitemdb.com/prod/trial/lookup?upc=${barcode}`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      console.log(`[PRODUCT_LOOKUP] UPCitemDB no result (status=${response.status})`);
      return { found: false };
    }

    const result = await response.json();

    if (result.code === 'OK' && result.items && result.items.length > 0) {
      console.log('[PRODUCT_LOOKUP] UPCitemDB success');
      const item = result.items[0];
      return {
        found: true,
        product: {
          product_name: item.title || item.brand || '',
          brands: item.brand || '',
          image_url: item.images && item.images.length > 0 ? item.images[0] : '',
          ingredients_text: item.description || '',
          nutriments: {},
          nutriscore_grade: '',
          categories: item.category || '',
        },
        source: 'UPCitemDB',
      };
    }

    console.log('[PRODUCT_LOOKUP] UPCitemDB no result');
    return { found: false };
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.warn('[PRODUCT_LOOKUP] UPCitemDB timeout');
    } else {
      console.warn('[PRODUCT_LOOKUP] UPCitemDB error:', error.message);
    }
    return { found: false };
  }
}
export function detectProductType(product: {
  product_name?: string;
  brands?: string;
  image_url?: string;
  ingredients_text?: string;
  nutriments?: any;
  nutriscore_grade?: string;
  categories?: string;
}) {
  const name = (product.product_name || '').toLowerCase();
  const categories = (product.categories || '').toLowerCase();
  const ingredients = (product.ingredients_text || '').toLowerCase();
  const brands = (product.brands || '').toLowerCase();

  const combined = `${name} ${categories} ${ingredients} ${brands}`;

  const isVeterinaryDiet =
    combined.includes('veterinary') ||
    combined.includes('veterinario') ||
    combined.includes('prescription') ||
    combined.includes('therapeutic') ||
    combined.includes('clinical') ||
    combined.includes('renal') ||
    combined.includes('gastrointestinal') ||
    combined.includes('urinary') ||
    combined.includes('hypoallergenic');

  const isTreat =
    combined.includes('treat') ||
    combined.includes('premio') ||
    combined.includes('reward') ||
    combined.includes('snack') ||
    combined.includes('golosina') ||
    combined.includes('chew') ||
    combined.includes('stick') ||
    combined.includes('biscuit') ||
    combined.includes('cookie');

  const isSnack = isTreat;

  return {
    isVeterinaryDiet,
    isTreat,
    isSnack,
  };
}

export function detectPetSpecies(product: {
  product_name?: string;
  brands?: string;
  image_url?: string;
  ingredients_text?: string;
  nutriments?: any;
  nutriscore_grade?: string;
  categories?: string;
}): 'cat' | 'dog' | 'unknown' {
  const name = (product.product_name || '').toLowerCase();
  const categories = (product.categories || '').toLowerCase();
  const ingredients = (product.ingredients_text || '').toLowerCase();
  const brands = (product.brands || '').toLowerCase();

  const combined = `${name} ${categories} ${ingredients} ${brands}`;

  const catSignals = [
    'cat',
    'cats',
    'gato',
    'gatos',
    'feline',
    'felino',
    'kitten',
    'gatito',
  ];

  const dogSignals = [
    'dog',
    'dogs',
    'perro',
    'perros',
    'canine',
    'canino',
    'puppy',
    'cachorro',
  ];

  const hasCatSignal = catSignals.some((term) => combined.includes(term));
  const hasDogSignal = dogSignals.some((term) => combined.includes(term));

  if (hasCatSignal && !hasDogSignal) return 'cat';
  if (hasDogSignal && !hasCatSignal) return 'dog';
  return 'unknown';
}