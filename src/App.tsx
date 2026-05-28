import React, { useState } from 'react';
import { PRODUCTS } from './data';
import { Product } from './types';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import InstallmentCalculator from './components/InstallmentCalculator';
import CheckoutModal from './components/CheckoutModal';
import QistChatBot from './components/QistChatBot';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import GuideStepSection from './components/GuideStepSection';
import MyOrdersSection from './components/MyOrdersSection';
import { ShieldCheck, CheckSquare, Trash2, Landmark, PhoneCall, ChevronRight, ArrowRight, ShoppingCart, HelpCircle, X, Heart, ArrowUpDown } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'calculator' | 'guide' | 'wishlist' | 'orders'>('catalog');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync orders count with local storage
  const [ordersCount, setOrdersCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('qisthub_orders');
      if (!saved) {
        return 2; // Preloaded mock seeds
      }
      return JSON.parse(saved).length;
    } catch {
      return 0;
    }
  });

  const refreshOrdersCount = () => {
    try {
      const saved = localStorage.getItem('qisthub_orders');
      if (saved) {
        setOrdersCount(JSON.parse(saved).length);
      } else {
        setOrdersCount(2);
      }
    } catch {
      setOrdersCount(0);
    }
  };

  // Wishlist state persisted in localStorage
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('qisthub_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const isExist = prev.some((item) => item.id === product.id);
      let updated;
      if (isExist) {
        updated = prev.filter((item) => item.id !== product.id);
        triggerNotice(`Removed ${product.name} from Wishlist`);
      } else {
        updated = [...prev, product];
        triggerNotice(`Added ${product.name} to Wishlist! ❤`);
      }
      localStorage.setItem('qisthub_wishlist', JSON.stringify(updated));
      return updated;
    });
  };
  
  // Cart management (holds the selected product with installment plan config)
  const [cartItem, setCartItem] = useState<{
    product: Product;
    bankId: string;
    months: number;
    downPayment: number;
  } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [showCheckout, setShowCheckout] = useState<boolean>(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>('default');

  const filteredProducts = (() => {
    const base = activeCategory === 'all'
      ? [...PRODUCTS]
      : PRODUCTS.filter(p => p.category === activeCategory);

    if (sortBy === 'price-low-to-high') {
      return base.sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-high-to-low') {
      return base.sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name-a-to-z') {
      return base.sort((a, b) => a.name.localeCompare(b.name));
    }
    return base;
  })();

  const handleAddToCart = (product: Product, bankId?: string, months?: number, downPayment?: number) => {
    setCartItem({
      product,
      bankId: bankId || 'alfalah',
      months: months || 10,
      downPayment: downPayment || 0
    });
    setSelectedProduct(null);
    setIsCartOpen(true);
    triggerNotice(`Added ${product.name} installment plan to cart.`);
  };

  const triggerNotice = (msg: string) => {
    setBannerNotice(msg);
    setTimeout(() => {
      setBannerNotice(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between font-sans selection:bg-sky-100 selection:text-sky-800">
      
      {/* Alert Notice Banner */}
      {bannerNotice && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-bold py-3 px-5 rounded-2xl shadow-xl flex items-center gap-2 animate-bounce">
          <CheckSquare className="h-4 w-4 text-emerald-400" />
          <span>{bannerNotice}</span>
          <button onClick={() => setBannerNotice(null)} className="text-white/40 hover:text-white ml-2 text-[10px] font-bold">X</button>
        </div>
      )}

      {/* Primary Navigation */}
      <Navbar
        onCartClick={() => setIsCartOpen(!isCartOpen)}
        cartCount={cartItem ? 1 : 0}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onTabChange={(tab) => {
          setActiveTab(tab);
          // Auto close cart drawer
          setIsCartOpen(false);
        }}
        activeTab={activeTab}
        wishlistCount={wishlist.length}
        ordersCount={ordersCount}
      />

      {/* Main Flow Portal */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex-1 w-full">
        
        {/* CATALOG VIEW */}
        {activeTab === 'catalog' && (
          <div className="space-y-10">
            {/* Elegant Hero Slider section with active Pakistani trust values */}
            <div className="bg-gradient-to-tr from-sky-900 to-sky-750 text-white rounded-[32px] overflow-hidden p-8 md:p-12 relative shadow-2xl shadow-sky-950/20">
              <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-10 pointer-events-none hidden md:block">
                <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-white/20 filter blur-3xl"></div>
                <div className="absolute right-20 top-10 w-64 h-64 rounded-full bg-sky-400/30 filter blur-2xl"></div>
              </div>

              <div className="max-w-2xl space-y-5 relative z-10">
                <div className="inline-flex items-center gap-1.5 bg-sky-500/20 px-3.5 py-1 rounded-xl text-xs font-bold font-mono tracking-wider uppercase text-sky-200">
                  <span className="inline-block w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
                  Shop 0% Interest Pakistan
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
                  No Full Card Locks Required. <br />
                  <span className="text-sky-300">Inspect First, Pay Monthly!</span>
                </h2>

                <p className="text-xs md:text-sm text-sky-100/90 leading-relaxed font-medium">
                  Pakistan's premium installment portal mirroring PriceOye values. Experience <span className="underline font-bold text-white">Check Karo, Pay Karo</span> door-parcel checking. Verify seal codes upfront while enjoying flexible interest-free bank EMI policies!
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-sky-100 font-bold">
                  <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-sky-300" /> Official PTA Approved Devices</span>
                  <span className="flex items-center gap-1"><Landmark className="h-4 w-4 text-sky-300" /> 0% EMI with top partner banks</span>
                </div>
              </div>
            </div>

            {/* Catalog Grid Section Headers */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none uppercase">
                  {activeCategory === 'all' ? 'Trending Devices' : `${activeCategory} options`}
                </h3>
                <span className="text-xs text-gray-500 block mt-1.5 font-medium">Click on any device to view live bank month-by-month qist comparisons</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {/* Sorting option select dropdown */}
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 shadow-xs">
                  <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider select-none">Sort:</span>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-xs font-bold text-slate-700 bg-transparent border-none appearance-none cursor-pointer focus:outline-none focus:ring-0 pr-4 relative"
                    style={{ backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><polyline points=\'6 9 12 15 18 9\'></polyline></svg>")', backgroundPosition: 'right center', backgroundRepeat: 'no-repeat', backgroundSize: '12px' }}
                  >
                    <option value="default">Featured</option>
                    <option value="price-low-to-high">Price: Low to High</option>
                    <option value="price-high-to-low">Price: High to Low</option>
                    <option value="name-a-to-z">Name: A to Z</option>
                  </select>
                </div>

                <div className="text-xs font-bold text-slate-500 bg-white border border-gray-150 px-3 py-2 rounded-xl w-fit shadow-xs">
                  Showing <span className="text-sky-600 font-black">{filteredProducts.length}</span> results
                </div>
              </div>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onViewDetails={setSelectedProduct}
                  isWishlisted={wishlist.some(item => item.id === prod.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          </div>
        )}

        {/* WISHLIST VIEW */}
        {activeTab === 'wishlist' && (
          <div className="space-y-8 animate-fade-in">
            {/* Wishlist Header Banner */}
            <div className="bg-gradient-to-tr from-rose-950 to-rose-750 text-white rounded-[32px] overflow-hidden p-8 md:p-12 relative shadow-xl">
              <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-15 pointer-events-none hidden md:block">
                <Heart className="absolute -right-10 -bottom-10 w-96 h-96 text-white/5 fill-white/10" />
              </div>

              <div className="max-w-2xl space-y-4 relative z-10">
                <div className="inline-flex items-center gap-1.5 bg-white/20 px-3.5 py-1 rounded-xl text-xs font-bold font-mono tracking-wider uppercase text-rose-100">
                  <Heart className="h-3 w-3 fill-rose-300 text-rose-300" />
                  Your Interest-Free Wishlist
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
                  Your Saved Selections
                </h2>

                <p className="text-xs md:text-sm text-rose-100/90 leading-relaxed font-semibold">
                  Track your desired devices and compare active Pakistani bank installment markups side-by-side whenever you are ready! No full upfront lock needed.
                </p>
              </div>
            </div>

            {/* List or Empty State */}
            {wishlist.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-3xl border border-gray-150 p-8 max-w-xl mx-auto space-y-5 shadow-xs">
                <div className="bg-rose-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-rose-500 animate-pulse">
                  <Heart className="h-8 w-8 text-rose-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-extrabold text-slate-850 text-base">Your Wishlist is Empty</h3>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
                    Explore our top electronics database of PTA-approved phones, laptops, and smartwatches. Tap the Heart button to pin them here!
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-black py-3 px-8 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer shadow-md shadow-sky-100 font-mono tracking-wider uppercase"
                >
                  Explore Catalog <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none uppercase">
                      My Wishlist Items ({wishlist.length})
                    </h3>
                    <span className="text-xs text-gray-400 block mt-1.5 font-medium">Saved installment devices available for instant check out</span>
                  </div>
                  <button
                    onClick={() => {
                      setWishlist([]);
                      localStorage.removeItem('qisthub_wishlist');
                      triggerNotice("Cleared your entire wishlist");
                    }}
                    className="text-xs font-bold text-red-500 hover:text-red-750 bg-red-50 border border-red-100 px-4 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    Clear All Saved
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {wishlist.map((prod) => (
                    <ProductCard
                      key={prod.id}
                      product={prod}
                      onViewDetails={setSelectedProduct}
                      isWishlisted={true}
                      onToggleWishlist={toggleWishlist}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* INSTALLMENT CALCULATOR VIEW */}
        {activeTab === 'calculator' && (
          <div className="animate-fade-in">
            <InstallmentCalculator />
          </div>
        )}

        {/* GUIDE SERVICES & FAQS VIEW */}
        {activeTab === 'guide' && (
          <div className="animate-fade-in">
            <GuideStepSection />
          </div>
        )}

        {/* MY ORDERS VIEW */}
        {activeTab === 'orders' && (
          <div className="animate-fade-in">
            <MyOrdersSection onBrowseClick={() => setActiveTab('catalog')} />
          </div>
        )}

      </main>

      {/* POPUP SLIDEOUT SIDE-DRAWER: CART AND EMI CONFIGURATION SUMMARY */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-slide-in relative border-l border-gray-100">
            {/* Cart Header */}
            <div>
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 text-sky-600" />
                  <h3 className="text-md font-bold text-slate-900 leading-none">Installment Cart</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-gray-50 hover:bg-gray-100 text-gray-400 p-2 rounded-full cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Cart state */}
              {!cartItem ? (
                <div className="text-center py-16 space-y-4">
                  <div className="bg-sky-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto text-sky-600">
                    <ShoppingCart className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-800 text-sm">Your installment cart is empty</p>
                    <p className="text-xs text-gray-400 max-w-[240px] mx-auto mt-1">Select a phone or watch from our catalog page to configure an active installment schedule.</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setActiveTab('catalog');
                    }}
                    className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold py-2 px-6 rounded-xl transition-all cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Cart Item Row */}
                  <div className="bg-gray-50/50 border border-gray-100 rounded-2xl p-4 space-y-4 relative">
                    <button
                      onClick={() => {
                        setCartItem(null);
                        triggerNotice("Removed installment item from cart.");
                      }}
                      className="absolute top-3 right-3 text-red-400 hover:text-red-500 hover:bg-red-55 p-1.5 rounded-full transition-colors cursor-pointer"
                      title="Delete plan"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="flex gap-3">
                      <img src={cartItem.product.image} alt={cartItem.product.name} className="h-16 w-16 object-contain rounded-lg bg-white p-1 border border-gray-100" />
                      <div className="pr-6">
                        <h4 className="font-bold text-slate-800 text-xs line-clamp-2 leading-tight">{cartItem.product.name}</h4>
                        <span className="text-[10px] text-sky-600 font-bold block mt-1 uppercase font-mono">{cartItem.product.brand} Warranty Included</span>
                      </div>
                    </div>

                    {/* Calculated EMI Details */}
                    <div className="bg-white border border-gray-100/80 rounded-xl p-3.5 space-y-2 text-xs font-medium text-slate-700">
                      <div className="flex justify-between border-b border-gray-100 pb-2 mb-1">
                        <span className="text-gray-400">Chosen Partner Bank:</span>
                        <span className="font-extrabold text-slate-800 uppercase tracking-tight">{cartItem.bankId} EMI</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Duration Period:</span>
                        <span className="font-extrabold text-sky-600">{cartItem.months} Months Plan</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Paid upfront Downpayment:</span>
                        <span className="font-bold text-emerald-600">Rs. {cartItem.downPayment.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t border-gray-100 pt-2 mt-2 font-black text-sm text-slate-900">
                        <span>Monthly Qist:</span>
                        <span className="text-sky-600 font-mono">
                          Rs. {Math.round((cartItem.product.price - cartItem.downPayment) / cartItem.months).toLocaleString()}<span className="text-[10px] font-bold">/mo</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Informational warning */}
                  <div className="bg-sky-50 border border-sky-100/50 rounded-2xl p-3.5 text-[11px] text-sky-850 space-y-1">
                    <p className="font-bold">Door-parcel Security Assured</p>
                    <p className="leading-relaxed">This order qualifies for standard <span className="font-bold text-sky-900">Check Karo, Pay Karo</span>. The courier agent will open the boxed seals in front of you on home delivery.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Check action buttons */}
            {cartItem && (
              <div className="pt-6 border-t border-gray-100 space-y-3">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setShowCheckout(true);
                  }}
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-extrabold py-3.5 px-4 rounded-xl text-center cursor-pointer flex items-center justify-center gap-1 shadow-md shadow-sky-100 transition-all text-xs"
                >
                  Proceed to Checkout <ArrowRight className="h-4.5 w-4.5" />
                </button>
                <p className="text-[10px] text-gray-400 text-center font-semibold">Gateway integrations powered by Safepay & PayFast solutions</p>
              </div>
            )}

          </div>
        </div>
      )}

      {/* FLOATING CHAT REPRESENTATIVE CHATBOT */}
      <QistChatBot />
      <WhatsAppFloatingButton />

      {/* PRODUCT CONFIGURATION COMPARISON MODAL DETAIL OVERLAYS */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          isWishlisted={wishlist.some(item => item.id === selectedProduct.id)}
          onToggleWishlist={toggleWishlist}
        />
      )}

      {/* CHECKOUT PROCEDURE MODAL OVERLAYS */}
      {showCheckout && cartItem && (
        <CheckoutModal
          product={cartItem.product}
          selectedBankId={cartItem.bankId}
          selectedMonths={cartItem.months}
          downPayment={cartItem.downPayment}
          onClose={() => setShowCheckout(false)}
          onOrderSuccess={() => {
            // clear cart item after invoice success
            setCartItem(null);
            setShowCheckout(false);
            triggerNotice("Your installment order has been received successfully! Thank you!");
            refreshOrdersCount();
            setActiveTab('orders');
          }}
        />
      )}

      {/* PERSISTENT DESIGN FOOTER BLOCK: Pakistan Bank Certifications and Badge references */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 py-12 mt-16 text-xs text-left">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-sky-500 text-slate-950 p-1.5 rounded-lg font-black font-mono">Qist</div>
                <h3 className="text-md font-bold text-white tracking-tight leading-none text-left">Qist<span className="text-sky-400">Hub</span> Pakistan</h3>
              </div>
              <p className="text-slate-400 font-medium leading-relaxed max-w-sm">
                Pakistan's premium, transparent shopping and installment hub. We offer genuine 0% EMI schedules on electronics to solve Pakistan's high-price burden. Complete security with local gateways.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-[10px] font-bold text-sky-400 uppercase tracking-widest font-mono">Our core pillars</h4>
              <ul className="text-slate-350 space-y-2 font-medium">
                <li>• Check Karo, Pay Karo - Open parcel inspection</li>
                <li>• No hidden markups on certified 0% plans</li>
                <li>• Flat processing fees calculated directly</li>
                <li>• Doorstep Cash and Card setups</li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-[10px] font-bold text-sky-400 uppercase tracking-widest font-mono">Secure Gateway Aggregators</h4>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="bg-slate-800 text-slate-300 font-semibold px-2.5 py-1 rounded border border-slate-700 font-mono text-[9px]">Safepay Gate</span>
                <span className="bg-slate-800 text-slate-300 font-semibold px-2.5 py-1 rounded border border-slate-700 font-mono text-[9px]">PayFast Web</span>
                <span className="bg-slate-800 text-slate-300 font-semibold px-2.5 py-1 rounded border border-slate-700 font-mono text-[9px]">Simpaisa Direct</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium leading-normal pt-1.5">Licensed by State Bank of Pakistan for escrow installment settlements.</p>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 font-medium">
            <p>© 2026 QistHub Pakistan Inc. All Rights Reserved. Tailored for Karachi, Lahore, & Islamabad installment shopping.</p>
            <div className="flex gap-4 font-bold text-slate-400">
              <span className="hover:text-white cursor-pointer" onClick={() => setActiveTab('guide')}>Privacy</span>
              <span className="hover:text-white cursor-pointer" onClick={() => setActiveTab('guide')}>FAQS</span>
              <span className="hover:text-white cursor-pointer" onClick={() => setActiveTab('guide')}>Contact Support</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
