import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { CreditCard, Wallet, Banknote, ShieldCheck, Truck, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';

const EGYPT_GOVERNORATES_EN = [
  'Cairo', 'Alexandria', 'Fayoum', 'Sohag', 'Giza', 'Qalyubia', 'Port Said', 'Suez',
  'Gharbia', 'Dakahlia', 'Sharqia', 'Asyut', 'Aswan', 'Luxor', 'Beheira', 'Matrouh', 'Red Sea'
];

const EGYPT_GOVERNORATES_AR = [
  'القاهرة', 'الإسكندرية', 'الفايوم', 'سوهاج', 'الجيزة', 'القليوبية', 'بورسعيد', 'السويس',
  'الغربية', 'الدقهلية', 'الشرقية', 'أسيوط', 'أسوان', 'الأقصر', 'البحيرة', 'مطروح', 'البحر الأحمر'
];

export default function CheckoutPage() {
  const { user } = useAuth();
  const { cartItems, groupedBySeller, subtotalEgp, sellerShippingSelections, clearCart } = useCart();
  const { t, isRtl } = useLanguage();
  const navigate = useNavigate();

  const governorateList = isRtl ? EGYPT_GOVERNORATES_AR : EGYPT_GOVERNORATES_EN;

  // Address inputs
  const [shippingFullName, setShippingFullName] = useState(user ? user.fullName || '' : '');
  const [shippingPhone, setShippingPhone] = useState(user ? user.phoneNumber || '' : '+201000000000');
  const [shippingAddress, setShippingAddress] = useState(isRtl ? '14 شارع دجلة المعادي، شارع 206' : '14 Degla Street, Road 206');
  const [shippingCity, setShippingCity] = useState(isRtl ? 'القاهرة' : 'Cairo');
  const [shippingGovernorate, setShippingGovernorate] = useState(isRtl ? 'القاهرة' : 'Cairo');

  // Payment method: 'CARD' | 'WALLET' | 'COD'
  const [paymentMethod, setPaymentMethod] = useState('CARD');

  // Sandbox Card / Wallet Details
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [walletPhone, setWalletPhone] = useState('+201012345678');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const SHIPPING_RATES = { EGYPT_POST: 40, PRIVATE_COURIER: 65, DIRECT_PICKUP: 0 };

  let combinedShippingTotal = 0;
  Object.values(groupedBySeller).forEach(group => {
    const chosen = sellerShippingSelections[group.sellerId] || 'EGYPT_POST';
    const finalMethod = (chosen === 'DIRECT_PICKUP' && !group.pickupAvailable) ? 'EGYPT_POST' : chosen;
    combinedShippingTotal += (SHIPPING_RATES[finalMethod] !== undefined ? SHIPPING_RATES[finalMethod] : 40);
  });

  // Gateway Fee policy: Card & Wallet 2.5% + 3 EGP, COD 0 EGP
  let gatewayFeeEgp = 0;
  if (paymentMethod === 'CARD' || paymentMethod === 'WALLET') {
    gatewayFeeEgp = Math.round((subtotalEgp * 0.025 + 3) * 100) / 100;
  }

  const grandTotalEgp = subtotalEgp + combinedShippingTotal + gatewayFeeEgp;
  const platformCommissionEgp = Math.round(subtotalEgp * 0.02 * 100) / 100;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!shippingFullName || !shippingPhone || !shippingAddress || !shippingCity || !shippingGovernorate) {
      setError('Please fill out all delivery address fields.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const token = localStorage.getItem('fibyti_token');
      const res = await fetch('/api/checkout/place-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items: cartItems,
          shippingFullName,
          shippingPhone,
          shippingAddress,
          shippingCity,
          shippingGovernorate,
          paymentMethod,
          sellerShippingSelections,
          paymentToken: `SANDBOX-TOKEN-${Date.now()}`
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to place order.');

      clearCart();
      navigate('/order-confirmation', { state: { orderResult: data } });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center">
        <h2 className="text-xl font-bold font-serif dark:text-white">{t('cartEmptyTitle')}</h2>
        <button onClick={() => navigate('/catalog')} className="mt-4 bg-artisan-terracotta text-white px-4 py-2 rounded-lg text-sm font-bold">
          {t('browseMarketplace')}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 border-b dark:border-slate-800 pb-4">
        <h1 className="text-3xl font-serif font-bold text-artisan-slate dark:text-white">{t('checkoutTitle')}</h1>
        <p className="text-sm text-artisan-slate/70 dark:text-slate-400 mt-1">{t('checkoutSubtitle')}</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-xl text-xs flex items-center space-x-2 rtl:space-x-reverse">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column: Address & Payment Method */}
        <div className="lg:col-span-2 space-y-8">

          {/* Section 1: Delivery Address */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-artisan-slate dark:text-white border-b dark:border-slate-800 pb-3">
              {t('deliveryAddress')}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('fullName')}</label>
                <input
                  type="text"
                  required
                  value={shippingFullName}
                  onChange={(e) => setShippingFullName(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('phoneWhatsApp')}</label>
                <input
                  type="text"
                  required
                  value={shippingPhone}
                  onChange={(e) => setShippingPhone(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5 font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('streetAddress')}</label>
                <input
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('cityDistrict')}</label>
                <input
                  type="text"
                  required
                  value={shippingCity}
                  onChange={(e) => setShippingCity(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('governorate')}</label>
                <select
                  value={shippingGovernorate}
                  onChange={(e) => setShippingGovernorate(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5"
                >
                  {governorateList.map(gov => (
                    <option key={gov} value={gov}>{gov}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Payment Gateway Selection */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="font-serif font-bold text-lg text-artisan-slate dark:text-white border-b dark:border-slate-800 pb-3 flex items-center justify-between">
              <span>{t('paymentOption')}</span>
              <span className="badge-gold text-xs">Sandbox Test Mode</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">

              {/* Electronic Wallets */}
              <label className={`p-4 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
                paymentMethod === 'WALLET' ? 'border-artisan-terracotta bg-artisan-terracotta/5 dark:bg-artisan-terracotta/20 font-bold' : 'border-gray-200 dark:border-slate-800'
              }`}>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'WALLET'}
                    onChange={() => setPaymentMethod('WALLET')}
                    className="text-artisan-terracotta"
                  />
                  <Wallet className="w-4 h-4 text-artisan-terracotta" />
                  <span>{t('eWallets')}</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-slate-400 font-normal mt-2">
                  {t('eWalletsDesc')}
                </p>
              </label>

              {/* Bank Card */}
              <label className={`p-4 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
                paymentMethod === 'CARD' ? 'border-artisan-terracotta bg-artisan-terracotta/5 dark:bg-artisan-terracotta/20 font-bold' : 'border-gray-200 dark:border-slate-800'
              }`}>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'CARD'}
                    onChange={() => setPaymentMethod('CARD')}
                    className="text-artisan-terracotta"
                  />
                  <CreditCard className="w-4 h-4 text-artisan-terracotta" />
                  <span>{t('bankCards')}</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-slate-400 font-normal mt-2">
                  {t('bankCardsDesc')}
                </p>
              </label>

              {/* Cash on Delivery */}
              <label className={`p-4 rounded-xl border cursor-pointer flex flex-col justify-between transition ${
                paymentMethod === 'COD' ? 'border-artisan-olive bg-artisan-olive/5 dark:bg-emerald-950/40 font-bold' : 'border-gray-200 dark:border-slate-800'
              }`}>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'COD'}
                    onChange={() => setPaymentMethod('COD')}
                    className="text-artisan-olive"
                  />
                  <Banknote className="w-4 h-4 text-artisan-olive" />
                  <span>{t('cashOnDelivery')}</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-slate-400 font-normal mt-2">
                  {t('cashOnDeliveryDesc')}
                </p>
              </label>
            </div>

            {/* Payment Details Input Fields (Sandbox Mode) */}
            {paymentMethod === 'CARD' && (
              <div className="bg-artisan-sand dark:bg-slate-800 p-4 rounded-xl border border-artisan-terracotta/20 dark:border-slate-700 space-y-3 text-xs">
                <div className="flex items-center justify-between font-bold text-artisan-slate dark:text-white">
                  <span>{t('cardDetails')}</span>
                  <span className="text-[11px] text-artisan-terracotta">{t('zeroRawCardNotice')}</span>
                </div>

                <div>
                  <label className="block text-gray-600 dark:text-slate-300 mb-1">{t('cardNumberLabel')}</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded p-2 text-sm font-mono dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-600 dark:text-slate-300 mb-1">{t('cardExpiryLabel')}</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded p-2 text-sm dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-600 dark:text-slate-300 mb-1">{t('cardCvvLabel')}</label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded p-2 text-sm dark:text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'WALLET' && (
              <div className="bg-artisan-sand dark:bg-slate-800 p-4 rounded-xl border border-artisan-terracotta/20 dark:border-slate-700 space-y-3 text-xs">
                <div className="font-bold text-artisan-slate dark:text-white">{t('walletDetails')}</div>
                <div>
                  <label className="block text-gray-600 dark:text-slate-300 mb-1">{t('walletPhoneLabel')}</label>
                  <input
                    type="text"
                    value={walletPhone}
                    onChange={(e) => setWalletPhone(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded p-2 text-sm font-mono dark:text-white"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'COD' && (
              <div className="bg-emerald-50 dark:bg-emerald-950/50 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center space-x-2 rtl:space-x-reverse">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{t('codNotice')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Split Shipments Breakdown & Order Totals */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm space-y-6 sticky top-24">
            <h3 className="font-serif font-bold text-lg text-artisan-slate dark:text-white border-b dark:border-slate-800 pb-3">{t('checkoutTotals')}</h3>

            {/* Split Shipments Recap */}
            <div className="space-y-3 text-xs">
              <div className="font-bold text-gray-700 dark:text-slate-300">{t('shipmentsSplit')} ({Object.keys(groupedBySeller).length} Artisans):</div>
              {Object.values(groupedBySeller).map((g) => {
                const chosen = sellerShippingSelections[g.sellerId] || 'EGYPT_POST';
                const cost = SHIPPING_RATES[chosen] !== undefined ? SHIPPING_RATES[chosen] : 40;
                return (
                  <div key={g.sellerId} className="bg-artisan-sand/60 dark:bg-slate-800 p-2.5 rounded-lg flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-bold text-artisan-slate dark:text-white block">
                        {isRtl && g.store_name_ar ? g.store_name_ar : g.storeName}
                      </span>
                      <span className="text-gray-500 dark:text-slate-400">{g.items.length} items • {chosen}</span>
                    </div>
                    <span className="font-semibold text-artisan-terracotta">+{cost} {t('egp')}</span>
                  </div>
                );
              })}
            </div>

            {/* Financial Breakdown */}
            <div className="space-y-2 border-t dark:border-slate-800 pt-4 text-xs">
              <div className="flex items-center justify-between text-artisan-slate dark:text-slate-200">
                <span>{t('productsSubtotal')}:</span>
                <span className="font-bold">{subtotalEgp} {t('egp')}</span>
              </div>

              <div className="flex items-center justify-between text-artisan-terracotta">
                <span>{t('splitShippingTotal')}:</span>
                <span className="font-bold">+{combinedShippingTotal} {t('egp')}</span>
              </div>

              <div className="flex items-center justify-between text-gray-500 dark:text-slate-400">
                <span>{t('gatewayFee')}:</span>
                <span className="font-bold">+{gatewayFeeEgp} {t('egp')}</span>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-700">
                <span className="font-bold">{t('commissionRate')}:</span> {platformCommissionEgp} {t('egp')} ({t('commissionDesc')})
              </div>

              <div className="border-t dark:border-slate-800 pt-3 flex items-baseline justify-between text-base font-extrabold text-artisan-slate dark:text-white">
                <span>{t('totalDue')}:</span>
                <span className="text-2xl text-artisan-terracotta dark:text-orange-400">{grandTotalEgp} <span className="text-xs font-normal text-artisan-slate dark:text-white">{t('egp')}</span></span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-artisan-terracotta text-white py-4 rounded-xl font-bold text-base hover:bg-artisan-terracotta-dark shadow-lg shadow-artisan-terracotta/20 transition flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              {submitting ? (
                <span>{t('processingOrder')}</span>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>{t('confirmOrder')} ({grandTotalEgp} {t('egp')})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
