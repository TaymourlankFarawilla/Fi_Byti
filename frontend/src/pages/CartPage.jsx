import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight, Store, MapPin, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const SHIPPING_RATES = {
  EGYPT_POST: 40,
  PRIVATE_COURIER: 65,
  DIRECT_PICKUP: 0
};

export default function CartPage() {
  const {
    cartItems,
    groupedBySeller,
    subtotalEgp,
    sellerShippingSelections,
    setSellerShipping,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const { t, isRtl } = useLanguage();
  const navigate = useNavigate();

  // Calculate combined shipping across all seller groups
  let combinedShippingTotal = 0;
  const sellerShipmentSummaries = Object.values(groupedBySeller).map(group => {
    const chosenMethod = sellerShippingSelections[group.sellerId] || 'EGYPT_POST';
    const finalMethod = (chosenMethod === 'DIRECT_PICKUP' && !group.pickupAvailable) ? 'EGYPT_POST' : chosenMethod;
    const cost = SHIPPING_RATES[finalMethod] !== undefined ? SHIPPING_RATES[finalMethod] : 40;
    combinedShippingTotal += cost;

    return {
      ...group,
      chosenMethod: finalMethod,
      shippingCostEgp: cost
    };
  });

  const grandTotalEgp = subtotalEgp + combinedShippingTotal;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-20 h-20 bg-artisan-sand dark:bg-slate-800 rounded-full flex items-center justify-center text-artisan-terracotta mx-auto mb-4 border border-artisan-terracotta/20 dark:border-slate-700">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-artisan-slate dark:text-white">{t('cartEmptyTitle')}</h2>
        <p className="text-sm text-artisan-slate/60 dark:text-slate-400 max-w-md mx-auto">
          {t('cartEmptySubtitle')}
        </p>
        <Link
          to="/catalog"
          className="mt-6 inline-flex items-center space-x-2 rtl:space-x-reverse bg-artisan-terracotta text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-artisan-terracotta-dark transition shadow-sm"
        >
          <span>{t('browseMarketplace')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8 border-b dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-artisan-slate dark:text-white">{t('cartTitle')}</h1>
          <p className="text-sm text-artisan-slate/70 dark:text-slate-400 mt-1">{t('cartSubtitle')}</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-red-600 dark:text-red-400 hover:underline flex items-center space-x-1 rtl:space-x-reverse font-bold"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{t('clearCart')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items Grouped by Seller */}
        <div className="lg:col-span-2 space-y-8">
          {sellerShipmentSummaries.map((group) => {
            const storeNameDisplay = isRtl ? (group.store_name_ar || group.storeName) : (group.store_name_en || group.storeName || group.store_name_ar);

            return (
              <div
                key={group.sellerId}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 overflow-hidden shadow-sm space-y-4"
              >
                {/* Seller Header */}
                <div className="bg-artisan-sand dark:bg-slate-800 p-4 border-b border-artisan-terracotta/15 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-9 h-9 rounded-full bg-artisan-terracotta text-white font-serif font-bold flex items-center justify-center text-base">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-base text-artisan-slate dark:text-white">
                        {storeNameDisplay}
                      </h3>
                      <div className="text-xs text-artisan-slate/60 dark:text-slate-400 flex items-center space-x-1 rtl:space-x-reverse">
                        <MapPin className="w-3 h-3 text-artisan-terracotta" />
                        <span>{t('artisanLocation')}: {group.sellerCity}</span>
                      </div>
                    </div>
                  </div>

                  <span className="badge-terracotta text-xs">
                    {t('shipmentFrom')} {storeNameDisplay}
                  </span>
                </div>

                {/* Items in this Seller Shipment */}
                <div className="divide-y dark:divide-slate-800 px-4">
                  {group.items.map((item) => {
                    const itemTitleDisplay = isRtl ? (item.name_ar || item.name) : (item.name_en || item.name || item.name_ar);

                    return (
                      <div key={item.productId} className="py-4 flex items-center space-x-4 rtl:space-x-reverse">
                        <img
                          src={item.imageUrl}
                          alt={itemTitleDisplay}
                          className="w-16 h-16 rounded-xl object-cover bg-artisan-sand dark:bg-slate-800 border dark:border-slate-700 shrink-0"
                        />

                        <div className="flex-1 min-w-0">
                          <Link to={`/products/${item.productId}`} className="font-serif font-bold text-sm text-artisan-slate dark:text-white hover:text-artisan-terracotta truncate block">
                            {itemTitleDisplay}
                          </Link>
                          <div className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                            {item.priceEgp} {t('egp')}
                          </div>

                          {/* Quantity control */}
                          <div className="flex items-center space-x-3 rtl:space-x-reverse mt-2">
                            <div className="flex items-center border dark:border-slate-700 rounded-lg bg-artisan-sand/40 dark:bg-slate-800">
                              <button
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                className="px-2.5 py-0.5 text-xs font-bold text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700"
                              >
                                -
                              </button>
                              <span className="px-3 py-0.5 text-xs font-bold text-artisan-slate dark:text-white">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                className="px-2.5 py-0.5 text-xs font-bold text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-[11px] text-gray-400">({t('maxAvailable')}: {item.stockQuantity})</span>
                          </div>
                        </div>

                        <div className="text-right rtl:text-left">
                          <span className="font-bold text-sm text-artisan-slate dark:text-amber-100 block">
                            {item.priceEgp * item.quantity} <span className="text-xs font-normal">{t('egp')}</span>
                          </span>
                          <button
                            onClick={() => removeFromCart(item.productId)}
                            className="text-gray-400 hover:text-red-600 mt-2 text-xs font-medium"
                          >
                            {t('remove')}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Per-Seller Shipping Selector */}
                <div className="p-4 bg-gray-50/60 dark:bg-slate-800/40 border-t border-gray-100 dark:border-slate-800 rounded-b-2xl space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-artisan-slate dark:text-white">
                    <span className="flex items-center space-x-1.5 rtl:space-x-reverse">
                      <Truck className="w-4 h-4 text-artisan-terracotta" />
                      <span>{t('chooseShipping')}:</span>
                    </span>
                    <span className="text-artisan-terracotta font-semibold">
                      + {group.shippingCostEgp} {t('egp')}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {/* Egypt Post */}
                    <label className={`p-2.5 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
                      group.chosenMethod === 'EGYPT_POST' ? 'border-artisan-terracotta bg-artisan-terracotta/5 dark:bg-artisan-terracotta/20 font-semibold' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                    }`}>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <input
                          type="radio"
                          name={`shipping-${group.sellerId}`}
                          checked={group.chosenMethod === 'EGYPT_POST'}
                          onChange={() => setSellerShipping(group.sellerId, 'EGYPT_POST')}
                          className="text-artisan-terracotta focus:ring-artisan-terracotta"
                        />
                        <span>{t('egyptPost')}</span>
                      </div>
                      <span className="text-gray-500 dark:text-slate-400 font-normal mt-1 text-[11px]">{t('egyptPostTime')}</span>
                    </label>

                    {/* Private Courier */}
                    <label className={`p-2.5 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
                      group.chosenMethod === 'PRIVATE_COURIER' ? 'border-artisan-terracotta bg-artisan-terracotta/5 dark:bg-artisan-terracotta/20 font-semibold' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800'
                    }`}>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <input
                          type="radio"
                          name={`shipping-${group.sellerId}`}
                          checked={group.chosenMethod === 'PRIVATE_COURIER'}
                          onChange={() => setSellerShipping(group.sellerId, 'PRIVATE_COURIER')}
                          className="text-artisan-terracotta focus:ring-artisan-terracotta"
                        />
                        <span>{t('privateCourier')}</span>
                      </div>
                      <span className="text-gray-500 dark:text-slate-400 font-normal mt-1 text-[11px]">{t('privateCourierTime')}</span>
                    </label>

                    {/* Direct Pickup */}
                    <label className={`p-2.5 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
                      !group.pickupAvailable ? 'opacity-50 cursor-not-allowed bg-gray-100 dark:bg-slate-800' : (group.chosenMethod === 'DIRECT_PICKUP' ? 'border-artisan-olive bg-artisan-olive/5 dark:bg-emerald-950/40 font-semibold' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800')
                    }`}>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <input
                          type="radio"
                          name={`shipping-${group.sellerId}`}
                          disabled={!group.pickupAvailable}
                          checked={group.chosenMethod === 'DIRECT_PICKUP'}
                          onChange={() => setSellerShipping(group.sellerId, 'DIRECT_PICKUP')}
                          className="text-artisan-olive focus:ring-artisan-olive"
                        />
                        <span>{t('directPickup')}</span>
                      </div>
                      <span className="text-gray-500 dark:text-slate-400 font-normal mt-1 text-[11px]">
                        {group.pickupAvailable ? t('directPickupTime') : t('unavailableStore')}
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary Box */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm space-y-6 sticky top-24">
            <h3 className="font-serif font-bold text-lg text-artisan-slate dark:text-white border-b dark:border-slate-800 pb-3">{t('orderSummary')}</h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between text-artisan-slate dark:text-slate-200">
                <span>{t('productsSubtotal')}:</span>
                <span className="font-bold text-sm">{subtotalEgp} {t('egp')}</span>
              </div>

              <div className="flex items-center justify-between text-artisan-slate dark:text-slate-200">
                <span>{t('splitShippingTotal')}:</span>
                <span className="font-bold text-sm text-artisan-terracotta">+{combinedShippingTotal} {t('egp')}</span>
              </div>

              <div className="bg-artisan-sand dark:bg-slate-800 p-3 rounded-xl border border-artisan-terracotta/10 dark:border-slate-700 space-y-1 text-[11px] text-artisan-slate/70 dark:text-slate-300">
                <div className="font-bold text-artisan-slate dark:text-white flex items-center justify-between">
                  <span>{t('commissionNotice')}:</span>
                  <span className="badge-gold">2% Intermediary</span>
                </div>
                <p>{t('commissionDesc')}</p>
              </div>

              <div className="border-t dark:border-slate-800 pt-3 flex items-baseline justify-between text-base font-extrabold text-artisan-slate dark:text-white">
                <span>{t('grandTotal')}:</span>
                <span className="text-2xl text-artisan-terracotta dark:text-orange-400">{grandTotalEgp} <span className="text-xs font-normal text-artisan-slate dark:text-white">{t('egp')}</span></span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-artisan-terracotta text-white py-4 rounded-xl font-bold text-base hover:bg-artisan-terracotta-dark shadow-lg shadow-artisan-terracotta/20 transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              <span>{t('proceedCheckout')}</span>
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
