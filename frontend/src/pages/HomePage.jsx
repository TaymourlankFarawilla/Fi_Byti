import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Store, MapPin, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getProductName, getStoreName, getCategoryName } from '../utils/productUtils';

const DEFAULT_CRAFT_FALLBACK = 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80';

export default function HomePage() {
  const { t, lang, isRtl } = useLanguage();
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [lang]);

  const fetchData = async () => {
    try {
      const [catRes, prodRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/products')
      ]);

      const catData = await catRes.json();
      const prodData = await prodRes.json();

      if (catData.categories) setCategories(catData.categories);
      if (prodData.products) setFeaturedProducts(prodData.products.slice(0, 8));
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-artisan-sand/60 dark:bg-slate-900 border border-artisan-terracotta/20 dark:border-slate-800 p-8 sm:p-12 lg:p-16">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse badge-gold px-3.5 py-1.5 rounded-full text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-300" />
            <span>{t('appName')} Marketplace</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-artisan-slate dark:text-amber-100 leading-tight">
            {t('heroTitlePrefix')}{' '}
            <span className="text-artisan-terracotta dark:text-orange-400 font-extrabold">{t('heroTitleSuffix')}</span>
          </h1>

          <p className="text-base sm:text-lg text-artisan-slate/80 dark:text-slate-300 leading-relaxed font-sans">
            {t('heroSubtitle')}
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/catalog"
              className="bg-artisan-terracotta text-white px-8 py-4 rounded-2xl font-bold text-base hover:bg-artisan-terracotta-dark transition shadow-lg shadow-artisan-terracotta/25 flex items-center space-x-2 rtl:space-x-reverse"
            >
              <span>{t('exploreCatalog')}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/register"
              className="bg-white dark:bg-slate-800 text-artisan-slate dark:text-white border border-gray-200 dark:border-slate-700 px-8 py-4 rounded-2xl font-bold text-base hover:bg-gray-50 dark:hover:bg-slate-700 transition"
            >
              {t('joinArtisanSeller')}
            </Link>
          </div>

          {/* Guarantees Pill Badges */}
          <div className="pt-6 border-t border-artisan-terracotta/15 dark:border-slate-800 flex flex-wrap gap-6 text-xs text-artisan-slate/70 dark:text-slate-400">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{t('verifiedSellers')}</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Store className="w-4 h-4 text-amber-600" />
              <span>{t('splitShipping')}</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>{t('postAndPickup')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Categories */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-artisan-slate dark:text-white">{t('categoriesTitle')}</h2>
            <p className="text-xs text-artisan-slate/60 dark:text-slate-400 mt-1">{t('categoriesSubtitle')}</p>
          </div>

          <Link to="/catalog" className="text-sm text-artisan-terracotta font-bold hover:underline flex items-center space-x-1 rtl:space-x-reverse">
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const catName = getCategoryName(cat, lang);
            return (
              <Link
                key={cat.id}
                to={`/catalog?category=${cat.slug}`}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition p-3 space-y-3 block"
              >
                <div className="h-32 rounded-xl overflow-hidden bg-artisan-sand dark:bg-slate-800">
                  <img
                    src={cat.image_url}
                    alt={catName}
                    onError={(e) => { e.target.onerror = null; e.target.src = DEFAULT_CRAFT_FALLBACK; }}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="text-center font-serif font-bold text-sm text-artisan-slate dark:text-white group-hover:text-artisan-terracotta transition">
                  {catName}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-artisan-slate dark:text-white">{t('highlightsTitle')}</h2>
          <p className="text-xs text-artisan-slate/60 dark:text-slate-400 mt-1">{t('highlightsSubtitle')}</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-gray-500">Loading catalog items...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => {
              const productName = getProductName(p, lang);
              const storeName = getStoreName(p, lang);

              return (
                <div key={p.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between p-4 space-y-4">
                  <Link to={`/products/${p.id}`} className="space-y-3 block">
                    <div className="h-52 rounded-xl overflow-hidden bg-artisan-sand dark:bg-slate-800 relative">
                      <img
                        src={p.images && p.images[0] ? p.images[0].image_url : p.primary_image}
                        alt={productName}
                        onError={(e) => { e.target.onerror = null; e.target.src = DEFAULT_CRAFT_FALLBACK; }}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      />
                      {p.pickup_available === 1 && (
                        <span className="absolute top-2 right-2 badge-olive text-[10px]">
                          Pickup Available
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="text-[11px] font-bold text-artisan-terracotta uppercase">{p.category_name}</div>
                      <h3 className="font-serif font-bold text-base text-artisan-slate dark:text-white line-clamp-1">{productName}</h3>
                      <div className="text-xs text-gray-500 dark:text-slate-400 flex items-center space-x-1.5 rtl:space-x-reverse">
                        <Store className="w-3.5 h-3.5 text-artisan-terracotta" />
                        <span className="truncate">{storeName} • {p.seller_city}</span>
                      </div>
                    </div>
                  </Link>

                  <div className="border-t dark:border-slate-800 pt-3 flex items-center justify-between">
                    <div>
                      <span className="text-lg font-extrabold text-artisan-slate dark:text-amber-100">{p.price_egp}</span>
                      <span className="text-xs text-gray-500 ml-1">{t('egp')}</span>
                    </div>

                    <Link
                      to={`/products/${p.id}`}
                      className="bg-artisan-terracotta text-white px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-artisan-terracotta-dark transition flex items-center space-x-1 rtl:space-x-reverse"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{t('viewAll')}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
