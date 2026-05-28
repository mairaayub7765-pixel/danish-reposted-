import React from 'react';
import { CreditCard, ShoppingBag, ShieldCheck, CheckCircle, Smartphone, Heart, Package } from 'lucide-react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onTabChange: (tab: 'catalog' | 'calculator' | 'guide' | 'wishlist' | 'orders') => void;
  activeTab: 'catalog' | 'calculator' | 'guide' | 'wishlist' | 'orders';
  wishlistCount: number;
  ordersCount: number;
}

export default function Navbar({
  onCartClick,
  cartCount,
  activeCategory,
  onCategoryChange,
  onTabChange,
  activeTab,
  wishlistCount,
  ordersCount
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-100 shadow-xs">
      {/* Top Banner: PriceOye trust indicators */}
      <div className="bg-sky-50 py-1.5 px-4 text-xs font-medium text-sky-800 flex items-center justify-between overflow-x-auto gap-4 whitespace-nowrap">
        <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
          <ShieldCheck className="h-4 w-4 text-sky-600 flex-shrink-0" />
          <span>Check Karo, Pay Karo - Open Parcel Delivery Service Across Pakistan</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="flex items-center gap-1">
            <CheckCircle className="h-3 w-3 text-emerald-500" /> 0% EMI Partners
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Live Updates
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div onClick={() => onTabChange('catalog')} className="flex items-center gap-2 cursor-pointer select-none">
          <div className="relative bg-gradient-to-tr from-sky-600 to-sky-400 text-white p-2 rounded-xl shadow-md shadow-sky-100">
            <CreditCard className="h-5 w-5" />
            <div className="absolute -bottom-1 -right-1 bg-yellow-400 w-2.5 h-2.5 rounded-full border border-white"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 leading-none flex items-center gap-1">
              Qist<span className="text-sky-600 font-extrabold">Hub</span>
            </h1>
            <span className="text-[10px] text-gray-400 font-mono tracking-wider uppercase block">Pakistan</span>
          </div>
        </div>

        {/* Central Nav Tabs */}
        <nav className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
          <button
            onClick={() => onTabChange('catalog')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'catalog'
                ? 'bg-white text-sky-600 shadow-xs ring-1 ring-gray-100'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Shop Installments
          </button>
          <button
            onClick={() => onTabChange('calculator')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'calculator'
                ? 'bg-white text-sky-600 shadow-xs ring-1 ring-gray-100'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Qist Calculator
          </button>
          <button
            onClick={() => onTabChange('guide')}
            className={`hidden md:inline-block px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'guide'
                ? 'bg-white text-sky-600 shadow-xs ring-1 ring-gray-100'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            How it Works
          </button>
          <button
            onClick={() => onTabChange('wishlist')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'wishlist'
                ? 'bg-white text-sky-600 shadow-xs ring-1 ring-gray-100'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
          </button>
          <button
            onClick={() => onTabChange('orders')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'orders'
                ? 'bg-white text-sky-600 shadow-xs ring-1 ring-gray-100'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            My Orders {ordersCount > 0 && `(${ordersCount})`}
          </button>
        </nav>

        {/* Action Controls / Cart */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onTabChange('orders')}
            className={`relative bg-gray-50 hover:bg-sky-50 hover:text-sky-600 p-2.5 rounded-xl border border-gray-100 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'orders' ? 'bg-sky-50 text-sky-600 border-sky-200 shadow-xs' : 'text-gray-600'
            }`}
            title="My Orders"
          >
            <Package className={`h-4 w-4 ${activeTab === 'orders' ? 'text-sky-600' : ''}`} />
            <span className="hidden sm:inline text-xs font-bold font-mono">My Orders</span>
            {ordersCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-slate-900 border border-white text-[9px] font-black h-5 w-5 rounded-full flex items-center justify-center font-mono shadow-xs">
                {ordersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onTabChange('wishlist')}
            className={`relative bg-gray-50 hover:bg-red-50 hover:text-red-500 p-2.5 rounded-xl border border-gray-100 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'wishlist' ? 'bg-red-50 text-red-500 border-red-200' : 'text-gray-600'
            }`}
            title="My Wishlist"
          >
            <Heart className={`h-4 w-4 ${activeTab === 'wishlist' ? 'fill-red-550 text-red-500' : ''}`} />
            <span className="hidden sm:inline text-xs font-bold font-mono">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onCartClick}
            className="relative bg-gray-50 hover:bg-sky-50 hover:text-sky-600 p-2.5 rounded-xl border border-gray-100 text-gray-600 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline text-xs font-bold font-mono">My Cart</span>
            {cartCount > 0 && (
               <span className="absolute -top-1.5 -right-1.5 bg-sky-600 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Categories sub-bar (Only on Catalog mode) */}
      {activeTab === 'catalog' && (
        <div className="bg-gray-50 border-t border-gray-100/80 px-4 md:px-6 overflow-x-auto scrollbar-none py-2.5 flex justify-center">
          <div className="flex items-center gap-2 max-w-5xl">
            {[
              { id: 'all', label: 'All Products' },
              { id: 'smartphones', label: 'Smartphones (PTA)' },
              { id: 'laptops', label: 'Laptops' },
              { id: 'wearables', label: 'Wearables / Watches' },
              { id: 'audio', label: 'Earbuds & Audio' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
