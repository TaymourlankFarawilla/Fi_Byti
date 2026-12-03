import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Store, MapPin, Package, Clock, ShieldCheck, Truck, Check, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { getProductName, getProductDesc, getProductMaterials, getStoreName } from '../utils/productUtils';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { lang, t, isRtl } = useLanguage();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [id, lang]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const r = await fetch(`/api/products/${id}`);
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || 'Product not found.');
      setProduct(data.product);
      if (data.product.images && data.product.images.length > 0) {
        setSelectedImage(data.product.images[0].image_url);
      }
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-artisan-terracotta border-t-transparent rounded-full mx-auto mb-3"></div>
        <p className="text-sm text-artisan-slate/70 dark:text-slate-400">
          {isRtl ? 'جاري تحميل تفاصيل المنتج الحرفي...' : 'Loading artisan product details...'}
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <AlertCircle className="w-12 h-12 text-artisan-terracotta mx-auto mb-4" />
        <h2 className="text-2xl font-serif font-bold text-artisan-slate dark:text-white">
          {isRtl ? 'المنتج غير موجود' : 'Listing Not Found'}
        </h2>
        <p className="text-sm text-artisan-slate/60 dark:text-slate-400 mt-2">
          {error || (isRtl ? 'هذا المنتج غير متاح حالياً أو تم حذفه.' : 'This product does not exist or has been removed.')}
        </p>
        <Link to="/catalog" className="mt-6 inline-block bg-artisan-terracotta text-white px-6 py-2.5 rounded-lg text-sm font-bold">
          {t('browseMarketplace')}
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock_quantity <= 0;
  const productName = getProductName(product, lang);
  const productDesc = getProductDesc(product, lang);
  const productMaterials = getProductMaterials(product, lang);
  const storeName = getStoreName(product, lang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-artisan-slate/60 dark:text-slate-400 mb-6 flex items-center space-x-2 rtl:space-x-reverse">
        <Link to="/" className="hover:underline">{isRtl ? 'الرئيسية' : 'Home'}</Link>
        <span>/</span>
        <Link to="/catalog" className="hover:underline">{t('exploreCatalog')}</Link>
        <span>/</span>
        <span className="text-artisan-slate dark:text-white font-medium truncate max-w-xs">{productName}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Photo Gallery */}
        <div className="space-y-4">
          <div className="h-96 sm:h-[450px] rounded-2xl overflow-hidden bg-artisan-sand dark:bg-slate-800 border border-artisan-terracotta/20 dark:border-slate-700 shadow-sm relative">
            <img
              src={selectedImage || product.images[0]?.image_url}
              alt={productName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex space-x-3 rtl:space-x-reverse overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  onClick={() => setSelectedImage(img.image_url)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                    selectedImage === img.image_url ? 'border-artisan-terracotta scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details & Purchasing */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
              <span className="badge-terracotta font-semibold uppercase tracking-wider">{product.category_name}</span>
              {product.pickup_available === 1 && (
                <span className="badge-olive">{isRtl ? 'متاح الاستلام المباشر من الورشة' : 'Direct Pickup Available'}</span>
              )}
            </div>

            <h1 className="text-3xl font-serif font-bold text-artisan-slate dark:text-white leading-tight">{productName}</h1>

            <div className="mt-4 flex items-baseline space-x-3 rtl:space-x-reverse">
              <span className="text-3xl font-extrabold text-artisan-slate dark:text-amber-100">{product.price_egp}</span>
              <span className="text-base text-artisan-slate/60 dark:text-slate-400 font-medium">{t('egp')}</span>
            </div>
          </div>

          {/* Stock Status Indicator */}
          <div className="p-3 rounded-xl border dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
            <span>{isRtl ? 'حالة المخزون والنشر:' : 'Listing Status & Stock:'}</span>
            {isOutOfStock ? (
              <span className="text-red-600 bg-red-50 dark:bg-red-950 px-2.5 py-1 rounded-full border border-red-200 dark:border-red-800">
                {t('outOfStock')}
              </span>
            ) : product.stock_quantity <= 3 ? (
              <span className="text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800">
                ⚠️ {isRtl ? `كمية محدودة: متبقي ${product.stock_quantity} قطع فقط!` : `Low Stock: Only ${product.stock_quantity} left!`}
              </span>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                ✓ {isRtl ? `متوفر بالمخزون (${product.stock_quantity} قطعة متاحة)` : `In Stock (${product.stock_quantity} items in stock)`}
              </span>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="font-serif font-bold text-sm text-artisan-slate dark:text-white mb-2">
              {isRtl ? 'وصف المنتج والتراث الحرفي' : 'Artisan Description'}
            </h3>
            <p className="text-sm text-artisan-slate/80 dark:text-slate-300 leading-relaxed whitespace-pre-line">{productDesc}</p>
          </div>

          {/* Specifications Table */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-artisan-terracotta/15 dark:border-slate-800 space-y-3 text-xs">
            <h3 className="font-serif font-bold text-sm text-artisan-slate dark:text-white border-b dark:border-slate-800 pb-2">
              {isRtl ? 'مواصفات الخامات والتصنيع' : 'Craft Specifications'}
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <div><strong className="text-gray-500 dark:text-slate-400">{isRtl ? 'الخامات:' : 'Materials:'}</strong> <p className="text-artisan-slate dark:text-slate-200 font-medium">{productMaterials}</p></div>
              <div><strong className="text-gray-500 dark:text-slate-400">{isRtl ? 'الأبعاد:' : 'Dimensions:'}</strong> <p className="text-artisan-slate dark:text-slate-200 font-medium">{product.size_dimensions}</p></div>
              <div><strong className="text-gray-500 dark:text-slate-400">{isRtl ? 'الوزن:' : 'Weight:'}</strong> <p className="text-artisan-slate dark:text-slate-200 font-medium">{product.weight_kg} kg</p></div>
              <div><strong className="text-gray-500 dark:text-slate-400">{isRtl ? 'مدة التصنيع:' : 'Production Lead Time:'}</strong> <p className="text-artisan-slate dark:text-slate-200 font-medium">{product.production_time_days} {isRtl ? 'أيام عمل' : 'business days'}</p></div>
            </div>

            <div className="border-t dark:border-slate-800 pt-2">
              <strong className="text-gray-500 dark:text-slate-400">{isRtl ? 'تفاصيل التغليف:' : 'Packaging Details:'}</strong>
              <p className="text-artisan-slate dark:text-slate-200 mt-0.5">{product.packaging_details}</p>
            </div>
          </div>

          {/* Quantity Selector & Add to Cart */}
          {!isOutOfStock && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <label className="text-xs font-bold text-artisan-slate dark:text-slate-300 uppercase">{isRtl ? 'الكمية:' : 'Quantity:'}</label>
                <div className="flex items-center border dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-gray-600 dark:text-slate-300 hover:bg-gray-100 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 font-bold text-sm text-artisan-slate dark:text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                    className="px-3 py-1.5 text-gray-600 dark:text-slate-300 hover:bg-gray-100 font-bold"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-gray-400">{t('maxAvailable')}: {product.stock_quantity}</span>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="w-full bg-artisan-terracotta text-white py-4 rounded-xl font-bold text-base hover:bg-artisan-terracotta-dark shadow-lg shadow-artisan-terracotta/20 transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{t('addToCart')} ({quantity})</span>
              </button>
            </div>
          )}

          {/* Seller Profile Banner */}
          <div className="bg-artisan-sand dark:bg-slate-800 p-5 rounded-xl border border-artisan-terracotta/20 dark:border-slate-700 flex items-start space-x-4 rtl:space-x-reverse">
            <div className="w-12 h-12 rounded-full bg-artisan-terracotta text-white flex items-center justify-center font-serif font-bold text-xl shrink-0">
              <Store className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <h4 className="font-serif font-bold text-sm text-artisan-slate dark:text-white">{storeName}</h4>
                <span className="badge-olive text-[10px]">{isRtl ? 'حرفي موثق الهوية' : 'Verified Artisan'}</span>
              </div>
              <p className="text-xs text-artisan-slate/70 dark:text-slate-300 line-clamp-2">{product.store_bio || (isRtl ? 'ورشة عمل مستقلة للحرف المصرية.' : 'Independent Egyptian craft workshop.')}</p>
              <div className="text-[11px] text-artisan-slate/60 dark:text-slate-400 flex items-center space-x-3 rtl:space-x-reverse pt-1">
                <span className="flex items-center space-x-1 rtl:space-x-reverse"><MapPin className="w-3.5 h-3.5 text-artisan-terracotta" /><span>{product.seller_city}, {product.seller_governorate}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
