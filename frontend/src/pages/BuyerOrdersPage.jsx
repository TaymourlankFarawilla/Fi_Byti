import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  ShoppingBag, Truck, CheckCircle2, Clock, MapPin, DollarSign,
  Filter, ArrowUpDown, CreditCard, Wallet, Banknote, Shield, Star, MessageSquare
} from 'lucide-react';
import { getProductName, getStoreName } from '../utils/productUtils';

export default function BuyerOrdersPage() {
  const { user, token } = useAuth();
  const { t, lang, isRtl } = useLanguage();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Sorting state
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedPayment, setSelectedPayment] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'price_desc' | 'price_asc'

  // Leave Review Modal state
  const [reviewingItem, setReviewingItem] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState('');

  useEffect(() => {
    if (token) {
      loadOrders();
    }
  }, [token, lang]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  const handleOpenReviewModal = (item, shipment) => {
    setReviewingItem({ item, shipment });
    setReviewRating(5);
    setReviewComment(isRtl ? 'منتج رائع وجودة ممتازة وتسليم سريع!' : 'Excellent handmade quality and fast delivery!');
    setReviewSuccessMsg('');
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewingItem) return;

    setSubmittingReview(true);
    setReviewSuccessMsg('');

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          sellerProfileId: reviewingItem.shipment.seller_profile_id,
          rating: reviewRating,
          comment: reviewComment
        })
      });

      const data = await res.json();
      setSubmittingReview(false);

      if (!res.ok) throw new Error(data.error || 'Failed to submit review.');

      setReviewSuccessMsg(t('reviewSubmittedSuccess'));
      setTimeout(() => {
        setReviewingItem(null);
        setReviewSuccessMsg('');
      }, 1500);
    } catch (err) {
      setSubmittingReview(false);
      alert(err.message);
    }
  };

  // Compute Grand Summary Metrics across ALL orders
  const metrics = useMemo(() => {
    let totalSpent = 0;
    let totalShipmentsCount = 0;
    let activeShipmentsCount = 0;

    orders.forEach(order => {
      totalSpent += (order.total_amount_egp || 0);
      if (order.shipments) {
        totalShipmentsCount += order.shipments.length;
        order.shipments.forEach(shp => {
          if (shp.fulfillment_status === 'CONFIRMED' || shp.fulfillment_status === 'IN_SHIPMENT') {
            activeShipmentsCount++;
          }
        });
      }
    });

    return {
      totalSpent: Math.round(totalSpent * 100) / 100,
      totalOrders: orders.length,
      totalShipmentsCount,
      activeShipmentsCount
    };
  }, [orders]);

  // Filtered and Sorted Orders
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      // Status filter
      if (selectedStatus !== 'ALL' && order.status !== selectedStatus) {
        return false;
      }

      // Payment Method filter
      if (selectedPayment !== 'ALL' && order.payment_method !== selectedPayment) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.created_at) - new Date(a.created_at);
      if (sortBy === 'oldest') return new Date(a.created_at) - new Date(b.created_at);
      if (sortBy === 'price_desc') return b.total_amount_egp - a.total_amount_egp;
      if (sortBy === 'price_asc') return a.total_amount_egp - b.total_amount_egp;
      return 0;
    });
  }, [orders, selectedStatus, selectedPayment, sortBy]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-artisan-terracotta border-t-transparent rounded-full mx-auto mb-3"></div>
        <p className="text-sm text-artisan-slate/70 dark:text-slate-400">Loading your purchase history...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b dark:border-slate-800 pb-4">
        <h1 className="text-3xl font-serif font-bold text-artisan-slate dark:text-white">{t('myOrdersTitle')}</h1>
        <p className="text-sm text-artisan-slate/70 dark:text-slate-400 mt-1">{t('myOrdersSubtitle')}</p>
      </div>

      {/* TOP FINANCIAL METRICS SUMMARY CARD */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Money Spent */}
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 p-6 rounded-2xl shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider opacity-90">{t('totalMoneySpent')}</span>
            <DollarSign className="w-5 h-5 text-slate-950 opacity-80" />
          </div>
          <div className="text-3xl font-black">{metrics.totalSpent} <span className="text-xs font-bold">{t('egp')}</span></div>
          <p className="text-[11px] opacity-90 font-medium">Grand total across {metrics.totalOrders} order(s)</p>
        </div>

        {/* Metric 2: Total Orders */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-gray-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">{t('totalOrdersPlaced')}</span>
            <ShoppingBag className="w-5 h-5 text-artisan-terracotta" />
          </div>
          <div className="text-3xl font-extrabold text-artisan-slate dark:text-white">{metrics.totalOrders}</div>
          <p className="text-[11px] text-gray-400">Purchased craft transactions</p>
        </div>

        {/* Metric 3: Total Shipments */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-gray-500 dark:text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">{t('totalShipmentsCount')}</span>
            <Truck className="w-5 h-5 text-artisan-terracotta" />
          </div>
          <div className="text-3xl font-extrabold text-artisan-slate dark:text-white">{metrics.totalShipmentsCount}</div>
          <p className="text-[11px] text-gray-400">Split shipments from artisan studios</p>
        </div>

        {/* Metric 4: Active In-Transit */}
        <div className="bg-emerald-50 dark:bg-emerald-950/40 p-6 rounded-2xl border border-emerald-300 dark:border-emerald-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-800 dark:text-emerald-300">
            <span className="text-xs font-bold uppercase tracking-wider">{t('activeShipments')}</span>
            <Clock className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-300">{metrics.activeShipmentsCount}</div>
          <p className="text-[11px] text-emerald-800 dark:text-emerald-400">Confirmed or currently in transit</p>
        </div>
      </div>

      {/* FILTER & SORTING CONTROLS */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4 text-xs">

        {/* Status Filter Tabs */}
        <div className="flex items-center space-x-2 rtl:space-x-reverse overflow-x-auto pb-1">
          <span className="font-bold text-gray-500 dark:text-slate-400 flex items-center space-x-1 rtl:space-x-reverse mr-2">
            <Filter className="w-3.5 h-3.5 text-artisan-terracotta" />
            <span>Status:</span>
          </span>

          {['ALL', 'DELIVERED', 'IN_SHIPMENT', 'CONFIRMED', 'CANCELLED'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition ${
                selectedStatus === st
                  ? 'bg-artisan-terracotta text-white shadow-sm'
                  : 'bg-artisan-sand/60 dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700'
              }`}
            >
              {st === 'ALL' ? t('allStatuses') : st}
            </button>
          ))}
        </div>

        {/* Payment Method & Sorting Dropdowns */}
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          {/* Payment Filter */}
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
            <span className="font-bold text-gray-500 dark:text-slate-400">Payment:</span>
            <select
              value={selectedPayment}
              onChange={(e) => setSelectedPayment(e.target.value)}
              className="bg-artisan-sand/60 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 dark:text-white rounded-lg p-1.5 font-bold"
            >
              <option value="ALL">{t('allPaymentMethods')}</option>
              <option value="CARD">Visa / Mastercard (Card)</option>
              <option value="WALLET">Mobile Wallet</option>
              <option value="COD">Cash on Delivery (COD)</option>
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
            <ArrowUpDown className="w-3.5 h-3.5 text-artisan-terracotta" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-artisan-sand/60 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 dark:text-white rounded-lg p-1.5 font-bold"
            >
              <option value="newest">{t('sortNewestFirst')}</option>
              <option value="oldest">{t('sortOldestFirst')}</option>
              <option value="price_desc">{t('sortPriceHighLow')}</option>
              <option value="price_asc">{t('sortPriceLowHigh')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* ORDERS LIST */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-12 rounded-2xl border border-dashed border-gray-300 dark:border-slate-800 text-center space-y-3 text-xs">
          <ShoppingBag className="w-10 h-10 text-artisan-terracotta mx-auto" />
          <h3 className="font-serif font-bold text-base text-artisan-slate dark:text-white">
            {orders.length > 0 ? t('noOrdersMatchFilter') : t('noOrdersYetBuyer')}
          </h3>
          <p className="text-gray-500 dark:text-slate-400 max-w-md mx-auto">{t('noOrdersDesc')}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-800 shadow-sm overflow-hidden space-y-4">

              {/* Order Header Banner */}
              <div className="bg-artisan-sand dark:bg-slate-800/80 p-5 border-b border-artisan-terracotta/15 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="font-serif font-bold text-base text-artisan-slate dark:text-white">Order #{order.id}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500 dark:text-slate-400">{new Date(order.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
                    Recipient: <strong className="text-artisan-slate dark:text-slate-200">{order.shipping_full_name}</strong> ({order.shipping_city}, {order.shipping_governorate})
                  </div>
                </div>

                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                  {/* Payment Method Badge */}
                  <span className="px-3 py-1 bg-white dark:bg-slate-900 rounded-full border dark:border-slate-700 text-gray-700 dark:text-slate-200 font-bold flex items-center space-x-1.5 rtl:space-x-reverse">
                    {order.payment_method === 'CARD' && <CreditCard className="w-3.5 h-3.5 text-blue-600" />}
                    {order.payment_method === 'WALLET' && <Wallet className="w-3.5 h-3.5 text-amber-600" />}
                    {order.payment_method === 'COD' && <Banknote className="w-3.5 h-3.5 text-emerald-600" />}
                    <span>{order.payment_method}</span>
                  </span>

                  {/* Order Fulfillment Badge */}
                  <span className={`px-3 py-1 rounded-full font-bold uppercase text-[11px] ${
                    order.status === 'DELIVERED' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                    order.status === 'IN_SHIPMENT' ? 'bg-blue-100 text-blue-800 border border-blue-300' :
                    order.status === 'CANCELLED' ? 'bg-red-100 text-red-800 border border-red-300' : 'bg-amber-100 text-amber-800 border border-amber-300'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Split Shipments per Seller Studio */}
              <div className="p-5 space-y-4 text-xs">
                <div className="font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider text-[11px]">
                  Artisan Studio Shipments ({order.shipments ? order.shipments.length : 0}):
                </div>

                {order.shipments && order.shipments.map((shp) => {
                  const storeNameDisplay = getStoreName(shp, lang);

                  return (
                    <div key={shp.id} className="bg-artisan-sand/40 dark:bg-slate-800/40 p-4 rounded-xl border border-gray-200 dark:border-slate-800 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b dark:border-slate-800 pb-2">
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                          <strong className="font-serif font-bold text-sm text-artisan-slate dark:text-white">{storeNameDisplay}</strong>
                          <span className="text-gray-400">📍 {shp.seller_city}</span>
                        </div>

                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                          <span className="badge-olive text-[11px]">Carrier: {shp.shipping_method}</span>
                          <span className="font-mono text-gray-500 dark:text-slate-400">Track: {shp.tracking_number}</span>
                        </div>
                      </div>

                      {/* Items list with Write Review Button */}
                      <div className="divide-y dark:divide-slate-800">
                        {shp.items && shp.items.map((itm) => (
                          <div key={itm.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-gray-700 dark:text-slate-300">
                            <div>
                              <strong className="text-artisan-slate dark:text-white">{itm.product_name}</strong>
                              <span className="text-gray-400 ml-2">x {itm.quantity}</span>
                            </div>

                            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                              <span className="font-bold text-artisan-slate dark:text-amber-100">{itm.total_price_egp} {t('egp')}</span>

                              <button
                                onClick={() => handleOpenReviewModal(itm, shp)}
                                className="bg-amber-500 text-slate-950 hover:bg-amber-600 px-3 py-1 rounded-lg font-bold text-[11px] flex items-center space-x-1 rtl:space-x-reverse shadow-sm transition"
                              >
                                <Star className="w-3.5 h-3.5 fill-slate-950" />
                                <span>{t('leaveReviewBtn')}</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center text-[11px] text-gray-500 dark:text-slate-400 border-t dark:border-slate-800 pt-2">
                        <span>Shipping Fee: +{shp.shipping_cost_egp} {t('egp')}</span>
                        <span className="font-bold text-artisan-terracotta">Shipment Subtotal: {shp.seller_subtotal_egp + shp.shipping_cost_egp} {t('egp')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Single Order Grand Total Footer */}
              <div className="bg-gray-50 dark:bg-slate-800/60 p-5 border-t border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="text-gray-500 dark:text-slate-400 space-x-4 rtl:space-x-reverse">
                  <span>Products: <strong>{order.subtotal_egp} {t('egp')}</strong></span>
                  <span>Shipping: <strong className="text-artisan-terracotta">+{order.total_shipping_egp} {t('egp')}</strong></span>
                  <span>Gateway Fee: <strong>+{order.total_gateway_fee_egp || 0} {t('egp')}</strong></span>
                </div>

                <div className="text-base font-extrabold text-artisan-slate dark:text-white flex items-baseline space-x-2 rtl:space-x-reverse">
                  <span>Order Grand Total:</span>
                  <span className="text-2xl text-artisan-terracotta dark:text-orange-400">{order.total_amount_egp} <span className="text-xs font-normal text-artisan-slate dark:text-white">{t('egp')}</span></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* LEAVE PRODUCT REVIEW MODAL */}
      {reviewingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 text-artisan-slate dark:text-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b dark:border-slate-800 pb-3">
              <h3 className="font-serif font-bold text-base text-artisan-slate dark:text-white flex items-center space-x-2 rtl:space-x-reverse">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span>{t('reviewModalTitle')}</span>
              </h3>
              <button onClick={() => setReviewingItem(null)} className="text-gray-400 font-bold">✕</button>
            </div>

            {reviewSuccessMsg && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 rounded-xl font-bold flex items-center space-x-2 rtl:space-x-reverse">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{reviewSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <strong className="block text-sm font-bold text-artisan-slate dark:text-white">{reviewingItem.item.product_name}</strong>
                <span className="text-gray-500 dark:text-slate-400 text-[11px]">Artisan Studio: {getStoreName(reviewingItem.shipment, lang)}</span>
              </div>

              {/* Star Rating Options (1.0 to 5.0 Stars in 0.5 increments) */}
              <div>
                <label className="block font-bold mb-2">{t('starRatingLabel')}</label>
                <div className="flex flex-wrap items-center gap-2">
                  {[5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1].map((starVal) => (
                    <button
                      type="button"
                      key={starVal}
                      onClick={() => setReviewRating(starVal)}
                      className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center space-x-1 rtl:space-x-reverse transition ${
                        reviewRating === starVal
                          ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                          : 'bg-artisan-sand dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-amber-200'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 fill-slate-950" />
                      <span>{starVal} ⭐</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">{t('reviewCommentLabel')}</label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-xl p-2.5 text-sm"
                />
              </div>

              <div className="border-t dark:border-slate-800 pt-4 flex justify-end space-x-3 rtl:space-x-reverse">
                <button
                  type="button"
                  onClick={() => setReviewingItem(null)}
                  className="px-4 py-2 border rounded-xl text-gray-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-xl shadow-sm"
                >
                  {submittingReview ? 'Submitting...' : t('submitReviewBtn')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
