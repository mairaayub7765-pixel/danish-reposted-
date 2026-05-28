import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PastOrder, Product } from '../types';
import { Package, Truck, CheckCircle2, Clock, Landmark, Smartphone, ShieldCheck, Mail, Phone, MapPin, CreditCard, Wallet, HelpCircle, Eye, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

interface MyOrdersSectionProps {
  onBrowseClick: () => void;
}

export default function MyOrdersSection({ onBrowseClick }: MyOrdersSectionProps) {
  const [orders, setOrders] = useState<PastOrder[]>([]);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  useEffect(() => {
    // Initial load and seed mock data if none exists
    const loadOrders = () => {
      try {
        const stored = localStorage.getItem('qisthub_orders');
        if (stored) {
          setOrders(JSON.parse(stored));
        } else {
          // Define beautiful authentic seed orders for Pakistani customers
          const seeds: PastOrder[] = [
            {
              orderId: 'QH-PK-584219',
              date: 'May 12, 2026',
              product: {
                id: 'galaxy-s24-ultra',
                name: 'Samsung Galaxy S24 Ultra',
                category: 'smartphones',
                brand: 'Samsung',
                price: 349999,
                originalPrice: 359999,
                image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=600',
                isPtaApproved: true,
                warranty: '1 Year Samsung Genuine Warranty',
                stock: 8,
                specs: {}
              },
              details: {
                fullName: 'Maira Ayub',
                email: 'mairaayub7765@gmail.com',
                phone: '03005553123',
                province: 'Sindh',
                city: 'Karachi',
                address: 'Flat 402, Block B, Silver Crest Apartments, Clifton Phase 2',
                postalCode: '75500',
                paymentMethod: 'credit_card_qist',
                selectedBankId: 'alfalah',
                selectedTenureMonths: 6
              },
              totals: {
                principal: 349999,
                loanAmount: 349999,
                markupAmount: 0,
                procFee: 950,
                monthlyQist: 58333,
                totalPayableToBank: 349999,
                totalOrderCost: 350949,
                initialDown: 0
              },
              expectedDelivery: 'Delivered',
              status: 'delivered'
            },
            {
              orderId: 'QH-PK-891043',
              date: 'May 23, 2026',
              product: {
                id: 'redmi-note-13-pro',
                name: 'Xiaomi Redmi Note 13 Pro',
                category: 'smartphones',
                brand: 'Xiaomi',
                price: 64999,
                originalPrice: 66999,
                image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
                isPtaApproved: true,
                warranty: '1 Year Mi Pakistan Official Warranty',
                stock: 25,
                specs: {}
              },
              details: {
                fullName: 'Kamran Shah',
                email: 'kamran.swat@gmail.com',
                phone: '03339912444',
                province: 'Khyber Pakhtunkhwa (KPK)',
                city: 'Peshawar',
                address: 'House No 12, Street 2, Sector F-3, Phase 6, Hayatabad',
                postalCode: '25000',
                paymentMethod: 'cash_on_delivery'
              },
              totals: {
                principal: 64999,
                loanAmount: 64999,
                markupAmount: 0,
                procFee: 0,
                monthlyQist: 0,
                totalPayableToBank: 0,
                totalOrderCost: 64999,
                initialDown: 0
              },
              expectedDelivery: 'Shipped',
              status: 'shipped'
            }
          ];
          localStorage.setItem('qisthub_orders', JSON.stringify(seeds));
          setOrders(seeds);
        }
      } catch (err) {
        console.error('Failed to load orders store:', err);
      }
    };
    loadOrders();
  }, []);

  const toggleExpand = (orderId: string) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const cycleOrderStatus = (orderId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setOrders((prev) => {
      const updated = prev.map((ord) => {
        if (ord.orderId === orderId) {
          let nextStatus: 'pending' | 'shipped' | 'delivered' = 'pending';
          if (ord.status === 'pending') nextStatus = 'shipped';
          else if (ord.status === 'shipped') nextStatus = 'delivered';
          
          let nextDelivery = ord.expectedDelivery;
          if (nextStatus === 'delivered') {
            nextDelivery = 'Delivered';
          } else if (nextStatus === 'shipped') {
            nextDelivery = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'short' });
          } else {
            nextDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'short' });
          }

          return {
            ...ord,
            status: nextStatus,
            expectedDelivery: nextDelivery
          };
        }
        return ord;
      });
      localStorage.setItem('qisthub_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const getStatusBadge = (status: 'pending' | 'shipped' | 'delivered') => {
    switch (status) {
      case 'pending':
        return (
          <motion.span
            key="pending"
            initial={{ opacity: 0, scale: 0.8, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200/60 px-2.5 py-1 rounded-full text-[10px] font-bold"
          >
            <Clock className="h-3 w-3 text-amber-500 animate-pulse" />
            Pending Verification
          </motion.span>
        );
      case 'shipped':
        return (
          <motion.span
            key="shipped"
            initial={{ opacity: 0, scale: 0.8, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-800 border border-sky-200/60 px-2.5 py-1 rounded-full text-[10px] font-bold"
          >
            <Truck className="h-3 w-3 text-sky-500" />
            Dispatched / Shipped
          </motion.span>
        );
      case 'delivered':
        return (
          <motion.span
            key="delivered"
            initial={{ opacity: 0, scale: 0.8, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/60 px-2.5 py-1 rounded-full text-[10px] font-bold"
          >
            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
            Delivered Security Confirmed
          </motion.span>
        );
    }
  };

  const clearOrders = () => {
    if (confirm("Are you sure you want to completely clear your local order history?")) {
      localStorage.removeItem('qisthub_orders');
      setOrders([]);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto my-6 px-4">
      {/* Banner */}
      <div className="bg-gradient-to-tr from-slate-900 to-slate-800 text-white rounded-[32px] overflow-hidden p-8 md:p-12 relative shadow-xl">
        <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-15 pointer-events-none hidden md:block">
          <Package className="absolute -right-10 -bottom-10 w-96 h-96 text-white/5 fill-white/10" />
        </div>

        <div className="max-w-2xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1 rounded-xl text-xs font-bold font-mono tracking-wider uppercase text-sky-200">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            State Bank Licensed Escrow Protocols
          </div>
          
          <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
            My Installment Purchase Ledger
          </h2>

          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-semibold">
            Track pending open-parcel box clearances, active monthly bank EMI qist breakdowns, and doorstep delivery statuses under Karachi, Lahore, and Islamabad riders.
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-gray-150 p-8 max-w-xl mx-auto space-y-5 shadow-xs">
          <div className="bg-sky-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-sky-600">
            <Package className="h-8 w-8 text-sky-500" />
          </div>
          <div className="space-y-2">
            <h3 className="font-extrabold text-slate-850 text-base">No Purchase History Found</h3>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
              You haven't completed any checkouts yet. Browse our transparent 0% interest electronic catalog to place your first installment order!
            </p>
          </div>
          <button
            onClick={onBrowseClick}
            className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-black py-3 px-8 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer shadow-md shadow-sky-100 font-mono tracking-wider uppercase"
          >
            Start Installment Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none uppercase">
                Active & Historic Orders ({orders.length})
              </h3>
              <span className="text-xs text-gray-400 block mt-1.5 font-medium">Verify doorstep parcels or review bank cards billing statements</span>
            </div>
            <button
              onClick={clearOrders}
              className="text-xs font-bold text-gray-500 hover:text-red-600 bg-white hover:bg-red-50 border border-gray-200 px-4 py-2 rounded-xl transition-all cursor-pointer self-start sm:self-auto"
            >
              Clear Order History
            </button>
          </div>

          <div className="space-y-4">
            {orders.map((ord) => {
              const isExpanded = expandedOrderId === ord.orderId;
              const hasBank = ord.details.paymentMethod === 'credit_card_qist';
              const hasWallet = ord.details.paymentMethod === 'mobile_wallet';
              
              return (
                <div 
                  key={ord.orderId} 
                  className="bg-white rounded-3xl border border-gray-150 shadow-xs overflow-hidden hover:border-sky-250 transition-all duration-300"
                >
                  {/* Order Card Collapsed Header */}
                  <div 
                    onClick={() => toggleExpand(ord.orderId)}
                    className="p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 cursor-pointer select-none bg-gray-50/50 hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {/* Product thumbnail */}
                      <img 
                        src={ord.product.image} 
                        alt={ord.product.name} 
                        className="h-14 w-14 object-contain rounded-xl bg-white p-1 border border-gray-100 shrink-0" 
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-xs font-mono font-bold text-slate-800 tracking-tight bg-slate-200/50 px-2 py-0.5 rounded-md">
                            {ord.orderId}
                          </span>
                          <span className="text-[11px] font-bold text-gray-400">
                            {ord.date}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-slate-900 text-xs md:text-sm leading-tight line-clamp-1 block">
                          {ord.product.name}
                        </h4>
                        <div className="flex gap-1.5 items-center text-[10px] text-gray-500 font-medium">
                          <span>Payment Mode:</span>
                          <span className="font-bold text-sky-600 uppercase">
                            {ord.details.paymentMethod === 'credit_card_qist' && `${ord.details.selectedBankId || 'Bank'} EMI`}
                            {ord.details.paymentMethod === 'mobile_wallet' && `${ord.details.selectedWalletType || 'Wallet'} Saver`}
                            {ord.details.paymentMethod === 'cash_on_delivery' && 'Cash on Delivery'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto border-t border-gray-150/40 md:border-none pt-3 md:pt-0 shrink-0">
                      <div className="text-left md:text-right space-y-0.5">
                        <span className="text-[10px] text-gray-400 block font-semibold uppercase">Grand Total Amount</span>
                        <span className="text-sm md:text-base font-black text-slate-900 font-mono">
                          Rs. {ord.totals.totalOrderCost.toLocaleString()}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2.5">
                        <AnimatePresence mode="wait" initial={false}>
                          {getStatusBadge(ord.status)}
                        </AnimatePresence>

                        <button
                          type="button"
                          onClick={(e) => cycleOrderStatus(ord.orderId, e)}
                          title="Advance order delivery status for testing simulation"
                          className="bg-sky-50 hover:bg-sky-100 text-sky-700 hover:text-sky-800 text-[10px] uppercase font-black px-2.5 py-1.5 rounded-xl border border-sky-150/50 shadow-3xs transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-1 font-mono"
                        >
                          <span>⚙ Advance</span>
                        </button>

                        <div className="bg-white p-2 border border-gray-150 rounded-xl text-gray-400 hover:text-sky-600 shadow-xs transition-colors">
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Expanded Details Area */}
                  {isExpanded && (
                    <div className="border-t border-gray-150 p-6 space-y-6 animate-fade-in bg-white">
                      
                      {/* Grid sections */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-2">
                        {/* 1. Customer Recipient & Shipping Location Details */}
                        <div className="md:col-span-4 space-y-3">
                          <h5 className="text-[10px] font-black tracking-widest text-slate-400 uppercase font-mono">
                            Recipient / Address
                          </h5>
                          <div className="bg-gray-50 rounded-2xl p-4 space-y-2.5 text-xs text-gray-600 font-medium">
                            <div className="flex items-center gap-2 font-bold text-slate-800">
                              <MapPin className="h-3.5 w-3.5 text-sky-600" />
                              <span>{ord.details.fullName}</span>
                            </div>
                            <p className="leading-relaxed border-t border-gray-150/50 pt-1.5">
                              {ord.details.address}
                            </p>
                            <p className="font-bold text-slate-700">
                              {ord.details.city}, {ord.details.province}
                            </p>
                            <div className="flex items-center gap-1.5 font-mono text-[9px] pt-1 border-t border-gray-150/50 text-gray-400">
                              <Phone className="h-3 w-3" /> {ord.details.phone}
                            </div>
                            <div className="flex items-center gap-1.5 font-mono text-[9px] text-gray-400 overflow-x-auto">
                              <Mail className="h-3 w-3" /> {ord.details.email}
                            </div>
                          </div>
                        </div>

                        {/* 2. Billing Rate split & Down Payment specifics */}
                        <div className="md:col-span-4 space-y-3">
                          <h5 className="text-[10px] font-black tracking-widest text-slate-400 uppercase font-mono">
                            Installment Terms & Rate
                          </h5>
                          <div className="bg-gray-50 rounded-2xl p-4 space-y-2.5 text-xs font-medium text-slate-700">
                            {hasBank && (
                              <div className="space-y-1.5">
                                <div className="flex justify-between border-b border-gray-150/60 pb-1.5 mb-1 text-[11px] font-bold text-sky-600">
                                  <span>Bank Schedule</span>
                                  <span className="uppercase">{ord.details.selectedBankId} EMI</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Monthly Payment:</span>
                                  <span className="font-mono font-extrabold text-slate-900">Rs. {ord.totals.monthlyQist.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Tenure Selected:</span>
                                  <span className="font-extrabold text-slate-800">{ord.details.selectedTenureMonths} Months plan</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Upfront Down Payment:</span>
                                  <span className="font-bold text-emerald-600">Rs. {ord.totals.initialDown.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Bank Processing Fee:</span>
                                  <span>Rs. {ord.totals.procFee.toLocaleString()}</span>
                                </div>
                              </div>
                            )}

                            {hasWallet && (
                              <div className="space-y-1.5 animate-fade-in">
                                <div className="flex justify-between border-b border-gray-150/60 pb-1.5 mb-1 text-[11px] font-bold text-sky-600">
                                  <span>Wallet Plan</span>
                                  <span className="uppercase">{ord.details.selectedWalletType}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Monthly Deposit Qist:</span>
                                  <span className="font-mono font-extrabold text-slate-900">Rs. {ord.totals.monthlyQist.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Duration Target:</span>
                                  <span className="font-extrabold text-slate-800">{ord.details.walletMonths} Months plan</span>
                                </div>
                                <div className="flex justify-between pb-1">
                                  <span>Account Registered:</span>
                                  <span className="font-mono font-bold">{ord.details.walletAccountNumber}</span>
                                </div>

                                {/* Active payment accounts for Monthly Qist */}
                                <div className="mt-3 bg-amber-50/50 border border-amber-200/60 rounded-xl p-2.5 space-y-2 text-[10px] text-amber-900">
                                  <p className="font-bold flex items-center gap-1.5 text-amber-950 uppercase tracking-wide">
                                    <Wallet className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                    Send Monthly Qist To:
                                  </p>
                                  <div className="space-y-1.5 font-mono text-slate-700">
                                    <div className="flex justify-between items-center bg-white p-1.5 rounded-lg border border-amber-100 flex-wrap gap-1">
                                      <span className="text-[10px] font-medium text-slate-650">EasyPaisa: <strong className="text-slate-900 text-xs">03316215263</strong></span>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          navigator.clipboard.writeText('03316215263');
                                          setCopiedText('ep-' + ord.orderId);
                                          setTimeout(() => setCopiedText(null), 2000);
                                        }}
                                        className="text-[8px] uppercase bg-emerald-500 hover:bg-emerald-600 text-white font-black px-1.5 py-0.5 rounded transition-colors"
                                      >
                                        {copiedText === 'ep-' + ord.orderId ? 'Copied ✓' : 'Copy'}
                                      </button>
                                    </div>
                                    <div className="flex justify-between items-center bg-white p-1.5 rounded-lg border border-amber-100 flex-wrap gap-1">
                                      <span className="text-[10px] font-medium text-slate-650">NayaPay & SadaPay: <strong className="text-slate-900 text-xs">03482640090</strong></span>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          navigator.clipboard.writeText('03482640090');
                                          setCopiedText('np-' + ord.orderId);
                                          setTimeout(() => setCopiedText(null), 2000);
                                        }}
                                        className="text-[8px] uppercase bg-sky-500 hover:bg-sky-600 text-white font-black px-1.5 py-0.5 rounded transition-colors"
                                      >
                                        {copiedText === 'np-' + ord.orderId ? 'Copied ✓' : 'Copy'}
                                      </button>
                                    </div>
                                  </div>
                                  <p className="text-[8.5px] text-amber-800 leading-normal font-medium max-w-xs">
                                    WhatsApp transfer screenshot to <span className="underline font-bold text-amber-950">03316215263</span> or <span className="underline font-bold text-amber-950 font-mono">03482640090</span> for quick verification.
                                  </p>
                                </div>
                              </div>
                            )}

                            {ord.details.paymentMethod === 'cash_on_delivery' && (
                              <div className="space-y-2 text-center text-emerald-800 bg-emerald-50/20 p-3 rounded-xl border border-emerald-100/50">
                                <ShieldCheck className="h-5 w-5 text-emerald-600 mx-auto" />
                                <p className="font-black text-[11px]">Check Karo, Pay Karo Actived</p>
                                <p className="text-[9px] text-slate-500 leading-normal">
                                  Karachi, Lahore & Islamabad local courier agents allow full device unbox inspection prior to cash payment.
                                </p>
                              </div>
                            )}

                            <div className="flex justify-between border-t border-gray-200 pt-2 font-black text-slate-900">
                              <span>Grand Settled Total:</span>
                              <span className="font-mono text-xs">Rs. {ord.totals.totalOrderCost.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        {/* 3. Expected Fulfillment & Open parcel checking guidelines */}
                        <div className="md:col-span-4 space-y-3">
                          <h5 className="text-[10px] font-black tracking-widest text-slate-400 uppercase font-mono">
                            Fulfillment Update
                          </h5>
                          <div className="bg-sky-50/50 rounded-2xl p-4 text-xs space-y-2.5 text-sky-900">
                            <div className="flex gap-2 items-start">
                              <Truck className="h-4.5 w-4.5 text-sky-600 shrink-0 mt-0.5" />
                              <div>
                                <h6 className="font-bold leading-tight text-sky-950">
                                  {ord.status === 'delivered' ? 'Shipment Confirmed' : 'Arrival Projections'}
                                </h6>
                                <p className="text-[11px] leading-relaxed text-sky-750">
                                  {ord.status === 'delivered' ? 'Doorstep parcel was inspected and cleared successfully on delivery.' : `Rider will deliver this package on or before ${ord.expectedDelivery}.`}
                                </p>
                              </div>
                            </div>

                            <div className="border-t border-sky-100/80 pt-2.5 space-y-1">
                              <p className="font-extrabold text-[11px] text-sky-950 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> IMEI Guard Protection
                              </p>
                              <p className="text-[10px] text-sky-700 leading-relaxed font-semibold">
                                Seal validation code was generated. Device is backed by an official {ord.product.warranty} from date of customer signoff.
                              </p>
                            </div>

                            <div className="border-t border-sky-100/80 pt-2 flex items-center justify-between gap-2.5">
                              <span className="text-[9.5px] font-black uppercase text-sky-850 tracking-wider font-mono">Demo Control:</span>
                              <button
                                type="button"
                                onClick={(e) => cycleOrderStatus(ord.orderId, e)}
                                className="bg-white hover:bg-sky-650 hover:text-white text-sky-600 border border-sky-200 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase font-mono tracking-wider shadow-2xs cursor-pointer transition-all hover:scale-[1.03]"
                              >
                                Cycle Status ➔
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Open parcel status notification footer card */}
                      <div className="bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3 text-[10px] text-gray-500 flex items-center gap-2 justify-between flex-wrap">
                        <span className="flex items-center gap-1 font-semibold">
                          <AlertCircle className="h-3.5 w-3.5 text-sky-500" />
                          Need to challenge or cancel this schedule? Reach our 24/7 support line at <strong className="text-gray-700">021-111-QIST (7478)</strong>.
                        </span>
                        <span className="font-mono text-[9px] text-gray-300 font-black uppercase">Licensed Pakistan Gateway System</span>
                      </div>

                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
