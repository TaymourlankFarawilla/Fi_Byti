/**
 * Foolproof Client-Side Localization Resolvers
 * Evaluates language dynamically in memory on every render
 * guaranteeing 100% instant, bidirectional translation switching.
 */

export function getProductName(product, lang) {
  if (!product) return '';
  if (lang === 'ar') {
    return product.name_ar || product.name || product.name_en || '';
  }
  return product.name_en || product.name || product.name_ar || '';
}

export function getProductDesc(product, lang) {
  if (!product) return '';
  if (lang === 'ar') {
    return product.description_ar || product.description || product.description_en || '';
  }
  return product.description_en || product.description || product.description_ar || '';
}

export function getProductMaterials(product, lang) {
  if (!product) return '';
  if (lang === 'ar') {
    return product.materials_ar || product.materials || product.materials_en || '';
  }
  return product.materials_en || product.materials || product.materials_ar || '';
}

export function getStoreName(store, lang) {
  if (!store) return '';
  if (typeof store === 'string') return store;
  if (lang === 'ar') {
    return store.store_name_ar || store.store_name || store.store_name_en || '';
  }
  return store.store_name_en || store.store_name || store.store_name_ar || '';
}

export function getCategoryName(category, lang) {
  if (!category) return '';
  if (typeof category === 'string') return category;
  if (lang === 'ar') {
    return category.name_ar || category.name || category.name_en || '';
  }
  return category.name_en || category.name || category.name_ar || '';
}
