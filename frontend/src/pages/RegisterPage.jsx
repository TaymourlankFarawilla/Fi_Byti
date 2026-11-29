import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Store, ShoppingBag, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';

const EGYPT_GOVERNORATES = [
  'Cairo', 'Alexandria', 'Fayoum', 'Sohag', 'Giza', 'Qalyubia', 'Port Said', 'Suez',
  'Gharbia', 'Dakahlia', 'Sharqia', 'Asyut', 'Aswan', 'Luxor', 'Beheira', 'Matrouh', 'Red Sea'
];

export default function RegisterPage() {
  const { register } = useAuth();
  const { t, isRtl } = useLanguage();
  const navigate = useNavigate();

  const [role, setRole] = useState('BUYER'); // 'BUYER' | 'SELLER'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+20');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Seller store fields
  const [storeName, setStoreName] = useState('');
  const [storeBio, setStoreBio] = useState('');
  const [city, setCity] = useState('Fayoum');
  const [governorate, setGovernorate] = useState('Fayoum');
  const [addressDetails, setAddressDetails] = useState('');
  const [pickupAvailable, setPickupAvailable] = useState(true);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError(isRtl ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const payload = {
        fullName,
        email,
        phoneNumber: phone,
        password,
        role,
        storeName: role === 'SELLER' ? storeName : undefined,
        storeBio: role === 'SELLER' ? storeBio : undefined,
        city: role === 'SELLER' ? city : undefined,
        governorate: role === 'SELLER' ? governorate : undefined,
        addressDetails: role === 'SELLER' ? addressDetails : undefined,
        pickupAvailable: role === 'SELLER' ? pickupAvailable : undefined
      };

      const res = await register(payload);
      setLoading(false);

      if (res.user.role === 'SELLER') {
        navigate('/seller');
      } else {
        navigate('/catalog');
      }
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-artisan-terracotta/20 dark:border-slate-800 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-artisan-terracotta/10 dark:bg-artisan-terracotta/20 text-artisan-terracotta mx-auto flex items-center justify-center font-serif font-bold text-2xl">
            🏺
          </div>
          <h1 className="text-2xl font-serif font-bold text-artisan-slate dark:text-white">{t('joinFiByti')}</h1>
          <p className="text-xs text-artisan-slate/60 dark:text-slate-400">
            {t('createAccountDesc')}
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-xl text-xs flex items-center space-x-2 rtl:space-x-reverse">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 text-xs">
          {/* Role Selection */}
          <div className="space-y-2">
            <label className="block font-bold text-artisan-slate dark:text-slate-200 uppercase tracking-wider">{t('iWantTo')}</label>
            <div className="grid grid-cols-2 gap-3">
              <label className={`p-3.5 rounded-xl border cursor-pointer flex flex-col items-center justify-center space-y-1.5 transition text-center ${
                role === 'BUYER' ? 'border-artisan-terracotta bg-artisan-terracotta/10 dark:bg-artisan-terracotta/20 font-bold text-artisan-terracotta' : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="role"
                  checked={role === 'BUYER'}
                  onChange={() => setRole('BUYER')}
                  className="hidden"
                />
                <ShoppingBag className="w-5 h-5" />
                <span className="text-xs">{t('shopCraftsBuyer')}</span>
              </label>

              <label className={`p-3.5 rounded-xl border cursor-pointer flex flex-col items-center justify-center space-y-1.5 transition text-center ${
                role === 'SELLER' ? 'border-artisan-terracotta bg-artisan-terracotta/10 dark:bg-artisan-terracotta/20 font-bold text-artisan-terracotta' : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-400'
              }`}>
                <input
                  type="radio"
                  name="role"
                  checked={role === 'SELLER'}
                  onChange={() => setRole('SELLER')}
                  className="hidden"
                />
                <Store className="w-5 h-5" />
                <span className="text-xs">{t('sellCraftsArtisan')}</span>
              </label>
            </div>
          </div>

          {/* User Fields */}
          <div className="space-y-3">
            <div>
              <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('fullName')}</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Sarah Mansour"
                className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('emailAddress')}</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="artisan@domain.eg"
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('phone')}</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+201000000000"
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5 font-mono text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('passwordLabel')}</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('confirmPasswordLabel')}</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-artisan-sand/40 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 dark:text-white rounded-lg p-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Seller Store Additional Fields */}
          {role === 'SELLER' && (
            <div className="bg-artisan-sand/50 dark:bg-slate-800/60 p-4 rounded-2xl border border-artisan-terracotta/20 dark:border-slate-700 space-y-3">
              <h3 className="font-serif font-bold text-sm text-artisan-slate dark:text-white border-b dark:border-slate-700 pb-2 flex items-center space-x-2 rtl:space-x-reverse">
                <Store className="w-4 h-4 text-artisan-terracotta" />
                <span>{t('artisanStoreDetails')}</span>
              </h3>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('storeNameLabel')}</label>
                <input
                  type="text"
                  required
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. Fayoum Clay Artistry"
                  className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-2.5 text-sm dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('storeBioLabel')}</label>
                <textarea
                  rows={2}
                  required
                  value={storeBio}
                  onChange={(e) => setStoreBio(e.target.value)}
                  placeholder="Traditional pottery techniques from Tunis Village..."
                  className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-2.5 text-sm dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('cityDistrict')}</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Fayoum"
                    className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-2.5 text-sm dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('governorate')}</label>
                  <select
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-2.5 text-sm dark:text-white"
                  >
                    {EGYPT_GOVERNORATES.map(gov => (
                      <option key={gov} value={gov}>{gov}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">{t('addressDetailsLabel')}</label>
                <input
                  type="text"
                  required
                  value={addressDetails}
                  onChange={(e) => setAddressDetails(e.target.value)}
                  placeholder="Tunis Village Workshop Road"
                  className="w-full bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-2.5 text-sm dark:text-white"
                />
              </div>

              <label className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer font-bold text-artisan-slate dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={pickupAvailable}
                  onChange={(e) => setPickupAvailable(e.target.checked)}
                  className="text-artisan-terracotta rounded"
                />
                <span>{t('pickupOptionLabel')}</span>
              </label>

              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl text-[11px] text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800 space-y-1">
                <div className="font-bold flex items-center space-x-1.5 rtl:space-x-reverse">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>{t('footerLawCompliance')}</span>
                </div>
                <p>{t('verificationDisclosure')}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-artisan-terracotta text-white py-3.5 rounded-xl font-bold text-sm hover:bg-artisan-terracotta-dark shadow-md transition"
          >
            {loading ? t('registering') : t('createAccountBtn')}
          </button>
        </form>

        <div className="border-t dark:border-slate-800 pt-4 text-center text-xs text-gray-500 dark:text-slate-400">
          <span>{t('alreadyHaveAccount')} </span>
          <Link to="/login" className="font-bold text-artisan-terracotta hover:underline">
            {t('signIn')}
          </Link>
        </div>
      </div>
    </div>
  );
}
