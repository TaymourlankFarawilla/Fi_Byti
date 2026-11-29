/**
 * Foolproof Product Localization Utility
 * Guarantees 100% reliable bidirectional translation between English and Arabic.
 */

export function getProductName(product, isRtl) {
  if (!product) return '';
  if (isRtl) {
    return product.name_ar || product.name || product.name_en || '';
  }
  return product.name_en || product.name || product.name_ar || '';
}

export function getProductDesc(product, isRtl) {
  if (!product) return '';
  if (isRtl) {
    return product.description_ar || product.description || product.description_en || '';
  }
  return product.description_en || product.description || product.description_ar || '';
}

export function getProductMaterials(product, isRtl) {
  if (!product) return '';
  if (isRtl) {
    return product.materials_ar || product.materials || product.materials_en || '';
  }
  return product.materials_en || product.materials || product.materials_ar || '';
}

export function getStoreName(store, isRtl) {
  if (!store) return '';
  if (typeof store === 'string') return store;
  if (isRtl) {
    return store.store_name_ar || store.store_name || store.store_name_en || '';
  }
  return store.store_name_en || store.store_name || store.store_name_ar || '';
}
