import React from 'react';
import { Product } from '../types';
import { Shield, Sparkles, AlertCircle, Heart } from 'lucide-react';

interface ProductCardProps {
  key?: any;
  product: Product;
  onViewDetails: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails, isWishlisted = false, onToggleWishlist }: ProductCardProps) {
  // Find minimum 0% EMI monthly payment (usually Alfalah or UBL 6 months, or 12 months if interest-free)
  // Let's assume standard 12 months installment rate as baseline for display
  const monthlyQist = Math.round(product.price / 12);
  const discountAmount = product.originalPrice - product.price;
  const isSmartphone = product.category === 'smartphones';

  return (
    <div
      onClick={() => onViewDetails(product)}
      className="group bg-white rounded-2xl border border-gray-100 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-100/30 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer h-full relative"
    >
      {/* Discount Tag */}
      {discountAmount > 0 && (
        <span className="absolute top-3 left-3 bg-amber-400 text-slate-900 text-[10px] font-bold px-2 py-1 rounded-lg z-10 shadow-xs">
          Save Rs. {discountAmount.toLocaleString()}
        </span>
      )}

      {/* Brand logo banner */}
      <span className="absolute top-3 right-3 text-[10px] font-extrabold text-gray-300 tracking-widest uppercase font-mono bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
        {product.brand}
      </span>

      {/* Wishlist Button */}
      {onToggleWishlist && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-11 right-3 z-10 bg-white hover:bg-red-50 text-gray-400 hover:text-red-500 p-2 rounded-full shadow-xs border border-gray-150 transition-all hover:scale-110 active:scale-95 duration-200 cursor-pointer flex items-center justify-center"
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-red-550 text-red-500 fill-red-500' : ''}`} />
        </button>
      )}

      {/* Product Image Area */}
      <div className="pt-8 pb-4 px-4 flex justify-center bg-gray-50/50 relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 object-contain group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-80 pointer-events-none"></div>
      </div>

      {/* Details Box */}
      <div className="p-4.5 flex-1 flex flex-col justify-between">
        <div>
          {/* Status badge: PTA Approved / Brand Warranty */}
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            {isSmartphone && product.isPtaApproved && (
              <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded-md border border-emerald-100">
                ⭐ PTA Approved
              </span>
            )}
            <span className="bg-sky-50 text-sky-700 text-[9px] font-bold px-1.5 py-0.5 rounded-md border border-sky-100 flex items-center gap-0.5">
              <Shield className="h-2.5 w-2.5" /> Brand Warranty
            </span>
          </div>

          <h3 className="font-bold text-gray-900 text-sm group-hover:text-sky-600 transition-colors line-clamp-2 min-h-[40px] leading-tight mb-2">
            {product.name}
          </h3>

          {/* Price Block */}
          <div className="flex items-baseline gap-2 mb-3.5">
            <span className="text-base font-extrabold text-gray-900">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Installments highlight: Qist Banner */}
        <div className="bg-sky-50/70 border border-sky-100 p-3 rounded-xl">
          <span className="block text-[9px] font-black text-sky-600 uppercase tracking-wider font-mono">
            Installments starting from
          </span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-sm font-extrabold text-sky-800">
              Rs. {monthlyQist.toLocaleString()}<span className="text-[10px] font-bold">/mo</span>
            </span>
            <span className="bg-sky-200 text-sky-800 text-[9px] font-bold px-1.5 py-0.5 rounded">
              0% EMI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
