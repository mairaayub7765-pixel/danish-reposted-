import React, { useState } from 'react';
import { Product, BankPlan } from '../types';
import { BANK_PLANS } from '../data';
import { X, ShieldCheck, CreditCard, Layers, Percent, Clock, Milestone, Heart } from 'lucide-react';

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, selectedBankId?: string, selectedMonths?: number, downPayment?: number) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export default function ProductDetailsModal({ product, onClose, onAddToCart, isWishlisted, onToggleWishlist }: ProductDetailsModalProps) {
  const [selectedBankId, setSelectedBankId] = useState<string>('alfalah');
  const [downPayment, setDownPayment] = useState<number>(0);
  const [activeView, setActiveView] = useState<'front' | 'back'>('front');

  const selectedBank = BANK_PLANS.find(b => b.id === selectedBankId) || BANK_PLANS[0];
  const maxDownPayment = Math.floor(product.price * 0.7); // limit down payment to 70%

  // Calculate installment breakdown based on custom down payment and tenure policies
  const calculateEMI = (months: number, rate: number, fee: number) => {
    const loanAmount = product.price - downPayment;
    const monthlyMarkupAmount = (loanAmount * (rate / 100));
    const totalMarkupAmount = monthlyMarkupAmount * months;
    const totalPayable = loanAmount + totalMarkupAmount;
    const monthlyPayment = Math.round(totalPayable / months);
    
    return {
      loanAmount,
      totalMarkupAmount,
      totalPayable,
      monthlyPayment,
      totalCostWithDownpayment: totalPayable + downPayment + fee
    };
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden relative max-h-[90vh] flex flex-col animate-fade-in">
        {/* Wishlist Button */}
        {onToggleWishlist && (
          <button
            onClick={() => onToggleWishlist(product)}
            className="absolute top-4 right-16 bg-gray-50 hover:bg-red-550 hover:text-red-500 text-gray-400 p-2.5 rounded-full border border-gray-100 transition-all z-20 cursor-pointer"
            title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        )}

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-50 hover:bg-red-50 hover:text-red-550 text-gray-400 p-2.5 rounded-full border border-gray-100 transition-all z-20 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Scrollable Container */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left: Product Images & Key Specs */}
            <div className="md:col-span-5 space-y-6">
              <div className="bg-gray-50/50 rounded-2xl p-6 relative flex flex-col items-center justify-center border border-gray-100 min-h-[340px]">
                <img
                  src={activeView === 'front' ? product.image : (product.imageBack || product.image)}
                  alt={`${product.name} - ${activeView} view`}
                  className="max-h-60 object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-slate-900 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase font-mono tracking-wider">
                  {product.category}
                </span>

                <span className="absolute top-3 right-3 bg-indigo-50 text-indigo-700 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-indigo-100 uppercase tracking-wide">
                  Original Photo
                </span>

                {/* Front & Back Button Controls */}
                {product.imageBack && (
                  <div className="mt-4 flex gap-2 w-full justify-center">
                    <button
                      type="button"
                      onClick={() => setActiveView('front')}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer border ${
                        activeView === 'front'
                          ? 'bg-sky-600 text-white border-transparent'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Front
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveView('back')}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer border ${
                        activeView === 'back'
                          ? 'bg-sky-600 text-white border-transparent'
                          : 'bg-white text-gray-550 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      Back
                    </button>
                  </div>
                )}
              </div>

              {/* Physical Dual-Face Preview Strips */}
              {product.imageBack && (
                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-xl border border-dashed border-gray-200">
                  <div 
                    onClick={() => setActiveView('front')}
                    className={`cursor-pointer rounded-lg p-1.5 bg-white border transition-all flex flex-col items-center gap-1 ${
                      activeView === 'front' ? 'border-sky-500 ring-2 ring-sky-50' : 'border-gray-150 hover:border-gray-250'
                    }`}
                  >
                    <img src={product.image} className="h-12 object-contain" referrerPolicy="no-referrer" />
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wide">Front View</span>
                  </div>
                  <div 
                    onClick={() => setActiveView('back')}
                    className={`cursor-pointer rounded-lg p-1.5 bg-white border transition-all flex flex-col items-center gap-1 ${
                      activeView === 'back' ? 'border-sky-500 ring-2 ring-sky-50' : 'border-gray-150 hover:border-gray-250'
                    }`}
                  >
                    <img src={product.imageBack} className="h-12 object-contain" referrerPolicy="no-referrer" />
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wide">Back View</span>
                  </div>
                </div>
              )}

              {/* Warranty and Trust Indicators */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-2xl text-center">
                  <ShieldCheck className="h-6 w-6 text-emerald-600 mx-auto mb-1.5" />
                  <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider font-mono">PTA Certification</span>
                  <span className="text-xs font-bold text-emerald-800">{product.isPtaApproved ? 'Approved Device' : 'Not Required'}</span>
                </div>
                <div className="bg-sky-50 border border-sky-100 p-3.5 rounded-2xl text-center">
                  <span className="block text-[9px] font-bold text-gray-400 font-mono uppercase">Warranty Policy</span>
                  <span className="text-xs font-bold text-sky-800 block mt-2">{product.warranty}</span>
                </div>
              </div>

              {/* Specs Table */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 tracking-wider uppercase font-mono mb-3">Specifications</h4>
                <div className="bg-gray-50 rounded-2xl border border-gray-100/80 p-4 space-y-2.5">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-start gap-4 text-xs border-b border-gray-100/55 pb-2 last:border-0 last:pb-0">
                      <span className="font-bold text-gray-500 shrink-0">{key}</span>
                      <span className="text-gray-800 text-right font-medium">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Price, Interactive Installment Configurator */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold text-sky-600 tracking-widest uppercase font-mono block mb-1">
                  {product.brand} Official
                </span>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  {product.name}
                </h2>
                
                {/* Product retail and markup state */}
                <div className="flex items-baseline gap-3 mt-3">
                  <span className="text-2xl font-black text-sky-600">
                    Rs. {product.price.toLocaleString()}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-400 line-through">
                      Rs. {product.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-lg font-mono">
                    AVAIL 0% INTEREST EMI
                  </span>
                </div>
              </div>

              {/* Installment customizer frame */}
              <div className="bg-gray-50/50 rounded-3xl border border-gray-100 p-5 space-y-5">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                  <CreditCard className="h-4.5 w-4.5 text-sky-600" />
                  <h3 className="text-xs font-black text-gray-800 uppercase tracking-wider font-mono">Custom Installment Calculator</h3>
                </div>

                {/* Sub-steps: 1. Adjust Downpayment */}
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-gray-500 font-mono uppercase tracking-wider">Step 1: Down Payment (Upfront PKR)</span>
                    <span className="text-sky-600 font-mono">Rs. {downPayment.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={maxDownPayment}
                    step="10000"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full accent-sky-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-gray-400 font-bold mt-1.5 font-mono">
                    <span>Rs. 0 (Default 0% Down)</span>
                    <span>Max {Math.round((maxDownPayment / product.price) * 100)}% Down (Rs. {maxDownPayment.toLocaleString()})</span>
                  </div>
                </div>

                {/* Sub-steps: 2. Select Bank Card */}
                <div>
                  <span className="block text-xs font-bold text-gray-500 font-mono uppercase tracking-wider mb-2">
                    Step 2: Partner Credit Bank Card
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BANK_PLANS.map((bank) => (
                      <button
                        key={bank.id}
                        onClick={() => setSelectedBankId(bank.id)}
                        className={`px-3 py-2 text-xs font-bold rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer ${
                          selectedBankId === bank.id
                            ? 'bg-sky-600 text-white border-transparent shadow-xs'
                            : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <span className="text-[10px] font-black uppercase font-mono">{bank.logo}</span>
                        <span>{bank.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sub-steps: 3. View Calculated Tenures Table */}
                <div>
                  <span className="block text-xs font-bold text-gray-500 font-mono uppercase tracking-wider mb-2">
                    Step 3: Choose Qist Duration Plans
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedBank.tenures.map((tenure) => {
                      const emi = calculateEMI(tenure.months, tenure.interestRate, tenure.processingFee);
                      return (
                        <div
                          key={tenure.months}
                          className="bg-white hover:border-sky-300 border border-gray-100 rounded-2xl p-4.5 flex flex-col justify-between transition-all"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className="bg-sky-50 text-sky-800 text-xs font-extrabold px-2.5 py-1 rounded-xl font-mono">
                              {tenure.months} Months
                            </span>
                            {tenure.interestRate === 0 ? (
                              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded font-mono">
                                0% EMI
                              </span>
                            ) : (
                              <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-1.5 py-0.5 rounded font-mono">
                                {tenure.interestRate}% Markup/mo
                              </span>
                            )}
                          </div>
                          
                          <div className="space-y-1 mt-2.5">
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-400 font-semibold">Monthly Qist:</span>
                              <span className="font-extrabold text-slate-800">Rs. {emi.monthlyPayment.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-400">Total Settled:</span>
                              <span className="font-bold text-gray-600 font-mono">Rs. {emi.totalPayable.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-[10px] text-gray-400 border-t border-gray-100 pt-1 mt-1">
                              <span>Fee (one-time):</span>
                              <span>Rs. {tenure.processingFee}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => onAddToCart(product, selectedBank.id, tenure.months, downPayment)}
                            className="w-full mt-4 bg-sky-600 hover:bg-sky-700 text-white py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer"
                          >
                            Order This Plan
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Security Shield Seal badge */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-xs text-emerald-800 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold mb-1">Check Karo, Pay Karo Assured</p>
                  <p className="font-medium text-emerald-700/90 leading-relaxed">
                    Under PriceOye guidelines, we support doorstep parcel checking across main regions of Pakistan. Check and switch on your item, verify the seal with IMEI, then approve! Feel complete shopping peace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
