import React, { useState } from 'react';
import { Product, BankPlan, CheckoutDetails, PaymentMethodType } from '../types';
import { BANK_PLANS } from '../data';
import { X, ShieldCheck, CheckCircle2, ChevronRight, Truck, CreditCard, Wallet, ClipboardCheck, Info, Landmark } from 'lucide-react';

interface CheckoutModalProps {
  product: Product;
  selectedBankId?: string;
  selectedMonths?: number;
  downPayment?: number;
  onClose: () => void;
  onOrderSuccess: () => void;
}

const PAKISTAN_PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa (KPK)',
  'Balochistan',
  'Islamabad Capital Territory',
  'Gilgit-Baltistan',
  'Azad Jammu & Kashmir (AJK)'
];

const POPULAR_CITIES: Record<string, string[]> = {
  'Punjab': ['Lahore', 'Faisalabad', 'Rawalpindi', 'Multan', 'Gujranwala', 'Sialkot', 'Sargodha', 'Bahawalpur'],
  'Sindh': ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana', 'Nawabshah', 'Mirpurkhas'],
  'Khyber Pakhtunkhwa (KPK)': ['Peshawar', 'Mardan', 'Abbottabad', 'Kohat', 'Swat'],
  'Balochistan': ['Quetta', 'Gwadar', 'Khuzdar', 'Turbat'],
  'Islamabad Capital Territory': ['Islamabad'],
  'Gilgit-Baltistan': ['Gilgit', 'Skardu'],
  'Azad Jammu & Kashmir (AJK)': ['Muzaffarabad', 'Mirpur']
};

export default function CheckoutModal({
  product,
  selectedBankId,
  selectedMonths,
  downPayment = 0,
  onClose,
  onOrderSuccess
}: CheckoutModalProps) {
  const [step, setStep] = useState<number>(1);
  const [details, setDetails] = useState<CheckoutDetails>({
    fullName: '',
    email: '',
    phone: '',
    cnic: '',
    province: 'Punjab',
    city: 'Lahore',
    address: '',
    postalCode: '',
    paymentMethod: selectedBankId ? 'credit_card_qist' : 'cash_on_delivery',
    selectedBankId: selectedBankId || '',
    selectedTenureMonths: selectedMonths || 10,
    selectedWalletType: 'easypaisa',
    walletAccountNumber: '',
    isCustomWalletPlan: false,
    walletMonths: 10
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isOrdering, setIsOrdering] = useState<boolean>(false);
  const [successOrder, setSuccessOrder] = useState<any | null>(null);
  const [copiedWallet, setCopiedWallet] = useState<string | null>(null);

  const bank = BANK_PLANS.find(b => b.id === details.selectedBankId);
  const tenureOption = bank?.tenures.find(t => t.months === details.selectedTenureMonths);

  // Calculate pricing based on options
  const calculateFinalTotals = () => {
    const principal = product.price;
    const initialDown = downPayment;
    const loanAmount = principal - initialDown;
    
    let markupAmount = 0;
    let procFee = 0;
    let monthlyQist = 0;

    if (details.paymentMethod === 'credit_card_qist' && bank && tenureOption) {
      markupAmount = (loanAmount * (tenureOption.interestRate / 100)) * tenureOption.months;
      procFee = tenureOption.processingFee;
      monthlyQist = Math.round((loanAmount + markupAmount) / tenureOption.months);
    } else if (details.paymentMethod === 'mobile_wallet') {
      // simulated wallet installment saver
      monthlyQist = Math.round(principal / (details.walletMonths || 3));
    }

    const totalPayableToBank = loanAmount + markupAmount;
    const totalOrderCost = principal + markupAmount + procFee;

    return {
      principal,
      loanAmount,
      markupAmount,
      procFee,
      monthlyQist,
      totalPayableToBank,
      totalOrderCost,
      initialDown
    };
  };

  const totals = calculateFinalTotals();

  // Validate form steps
  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!details.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!details.email.trim() || !/\S+@\S+\.\S+/.test(details.email)) newErrors.email = 'Valid Email is required';
    if (!details.phone.trim() || !/^03\d{9}$/.test(details.phone.replace(/[-\s]/g, ''))) {
      newErrors.phone = 'Should match Pakistani mobile format (e.g. 03001234567)';
    }
    const cnicClean = (details.cnic || '').replace(/[-\s]/g, '');
    if (!cnicClean) {
      newErrors.cnic = 'CNIC (National ID Card Number) is required';
    } else if (!/^\d{13}$/.test(cnicClean)) {
      newErrors.cnic = 'CNIC must be a 13-digit number (e.g. 35202-1234567-8)';
    }
    if (!details.address.trim()) newErrors.address = 'Detailed street address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmitOrder = () => {
    if (details.paymentMethod === 'mobile_wallet' && !details.walletAccountNumber) {
      setErrors({ ...errors, walletAccountNumber: 'Mobile Wallet Account Number is required' });
      return;
    }

    setIsOrdering(true);
    
    setTimeout(() => {
      setIsOrdering(false);
      const generatedOrderId = 'QH-PK-' + Math.floor(100000 + Math.random() * 900000);
      const formattedDate = new Date().toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
      const expectedDeliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'short' });
      
      const newOrder = {
        orderId: generatedOrderId,
        date: formattedDate,
        product,
        details,
        totals,
        expectedDelivery: expectedDeliveryDate,
        status: 'pending' as const
      };

      try {
        const storedOrders = localStorage.getItem('qisthub_orders');
        const ordersList = storedOrders ? JSON.parse(storedOrders) : [];
        ordersList.unshift(newOrder);
        localStorage.setItem('qisthub_orders', JSON.stringify(ordersList));
      } catch (e) {
        console.error('Error writing order to local storage', e);
      }

      setSuccessOrder(newOrder);
      setStep(3);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header toolbar */}
        <div className="border-b border-gray-100 p-5 flex items-center justify-between bg-sky-50/50">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-sky-600" />
            <div>
              <h2 className="text-md font-bold text-gray-900 leading-none">Pakistan Safe Checkout</h2>
              <span className="text-[10px] text-gray-500 font-medium">Secured with PayFast & Safepay aggregators</span>
            </div>
          </div>
          {step < 3 && (
            <button
              onClick={onClose}
              className="bg-white hover:bg-red-50 hover:text-red-500 text-gray-400 p-2 rounded-full border border-gray-100 transition-all cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          )}
        </div>

        {/* Step indicator */}
        {step < 3 && (
          <div className="flex bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-500 font-mono">
            <div className={`flex-1 py-3 text-center border-r border-gray-100 ${step === 1 ? 'text-sky-600 bg-white border-b-2 border-b-sky-600' : ''}`}>
              1. Shipping Address
            </div>
            <div className={`flex-1 py-3 text-center ${step === 2 ? 'text-sky-600 bg-white border-b-2 border-b-sky-600' : ''}`}>
              2. Payment & Qist Schedule
            </div>
          </div>
        )}

        {/* Scrollable Container */}
        <div className="overflow-y-auto p-6 md:p-8 flex-1">
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Form container */}
              <div className="md:col-span-7 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono mb-2">Delivery Details</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={details.fullName}
                      onChange={(e) => setDetails({ ...details, fullName: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all"
                      placeholder="e.g. Muhammad Ali"
                    />
                    {errors.fullName && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={details.email}
                      onChange={(e) => setDetails({ ...details, email: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all"
                      placeholder="ali@gmail.com"
                    />
                    {errors.email && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Mobile number</label>
                    <input
                      type="text"
                      value={details.phone}
                      onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all font-mono"
                      placeholder="e.g. 03001234567"
                    />
                    {errors.phone && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">CNIC / ID Card Number</label>
                    <input
                      type="text"
                      value={details.cnic}
                      onChange={(e) => setDetails({ ...details, cnic: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all font-mono"
                      placeholder="e.g. 35202-1234567-8"
                    />
                    {errors.cnic && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.cnic}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Province</label>
                    <select
                      value={details.province}
                      onChange={(e) => {
                        const prov = e.target.value;
                        setDetails({ ...details, province: prov, city: POPULAR_CITIES[prov]?.[0] || '' });
                      }}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all"
                    >
                      {PAKISTAN_PROVINCES.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">City</label>
                    <select
                      value={details.city}
                      onChange={(e) => setDetails({ ...details, city: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all"
                    >
                      {(POPULAR_CITIES[details.province] || []).map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Postal Code (Optional)</label>
                    <input
                      type="text"
                      value={details.postalCode}
                      onChange={(e) => setDetails({ ...details, postalCode: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all font-mono"
                      placeholder="e.g. 54000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Complete House / Street Address</label>
                  <textarea
                    rows={2}
                    value={details.address}
                    onChange={(e) => setDetails({ ...details, address: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:bg-white focus:border-sky-500 transition-all"
                    placeholder="e.g. House #33, St #5, DHA Phase 5, Block-C"
                  />
                  {errors.address && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.address}</p>}
                </div>

                {/* Corporate Deposits for Instalment Users */}
                <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-4 space-y-2 mt-1 animate-fade-in text-left">
                  <div className="flex gap-2 items-center text-amber-950 font-bold">
                    <Wallet className="h-4.5 w-4.5 text-amber-600" />
                    <span className="text-[11px] uppercase tracking-wide">Installment Users Deposit Accounts</span>
                  </div>
                  
                  <p className="text-[10px] text-amber-800 font-medium">
                    This is just for instalment/saving program users. Please submit your custom installment dues or downpayment to either of our verified corporate accounts:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                    <div className="bg-white p-2 border border-amber-100/85 rounded-xl flex justify-between items-center">
                      <div>
                        <span className="text-[9px] font-bold text-gray-400 block">EasyPaisa Account:</span>
                        <span className="font-mono font-black text-slate-800 text-[11px]">03316215263</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText('03316215263');
                          setCopiedWallet('step1_ep');
                          setTimeout(() => setCopiedWallet(null), 2000);
                        }}
                        className="text-[9px] bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded cursor-pointer transition-colors"
                      >
                        {copiedWallet === 'step1_ep' ? 'Copied ✓' : 'Copy'}
                      </button>
                    </div>

                    <div className="bg-white p-2 border border-amber-100/85 rounded-xl flex justify-between items-center">
                      <div>
                        <span className="text-[9px] font-bold text-gray-400 block">NayaPay & SadaPay Account:</span>
                        <span className="font-mono font-black text-slate-800 text-[11px]">03482640090</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText('03482640090');
                          setCopiedWallet('step1_np');
                          setTimeout(() => setCopiedWallet(null), 2000);
                        }}
                        className="text-[9px] bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold px-2 py-0.5 rounded cursor-pointer transition-colors"
                      >
                        {copiedWallet === 'step1_np' ? 'Copied ✓' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <p className="text-[8.5px] text-amber-700 font-semibold leading-normal">
                    * Kindly capture a screenshot of your transfer receipt and send it to us via WhatsApp at <span className="underline font-bold text-amber-950 font-mono text-[9px]">03316215263</span> or <span className="underline font-bold text-amber-950 font-mono text-[9px]">03482640090</span> for instant downpayment ledger approval.
                  </p>
                </div>
              </div>

              {/* Order quick overview */}
              <div className="md:col-span-5 space-y-5">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Invoice Summary</h3>
                <div className="bg-gray-50 rounded-2xl border border-gray-100 p-4.5 space-y-4">
                  <div className="flex gap-3">
                    <img src={product.image} alt={product.name} className="h-14 w-14 object-contain rounded-lg bg-white p-1 shrink-0 border border-gray-100" />
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs line-clamp-2 leading-tight">{product.name}</h4>
                      <span className="text-[10px] text-gray-400 font-bold block mt-1 uppercase font-mono">{product.brand} Warranty Included</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200/60 pt-3 space-y-1.5 text-xs">
                    <div className="flex justify-between font-medium">
                      <span className="text-gray-500">Retail price:</span>
                      <span className="text-slate-800 font-semibold">Rs. {product.price.toLocaleString()}</span>
                    </div>
                    {downPayment > 0 && (
                      <div className="flex justify-between font-medium text-emerald-600">
                        <span>Paid upfront down payment:</span>
                        <span>- Rs. {downPayment.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-extrabold text-sm border-t border-gray-200/50 pt-3 mt-3">
                      <span>Total balance payable:</span>
                      <span className="text-sky-600 font-mono">Rs. {(product.price - downPayment).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  Confirm Address Details <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Central Options */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono mb-3">Choose Payment Framework</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {/* CC EMI Plan */}
                    {selectedBankId && (
                      <div
                        onClick={() => setDetails({ ...details, paymentMethod: 'credit_card_qist' })}
                        className={`p-4.5 rounded-2xl border transition-all cursor-pointer ${
                          details.paymentMethod === 'credit_card_qist'
                            ? 'bg-sky-50/50 border-sky-400 shadow-xs'
                            : 'bg-white border-gray-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="flex items-center gap-2 text-xs font-bold text-slate-800">
                            <Landmark className="h-4 w-4 text-sky-600" /> Standard Bank EMI / Installment
                          </span>
                          <span className="bg-sky-100 text-sky-800 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase font-mono">
                            0% Interest Active
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 leading-normal">
                          Convert full balance to easy monthly payments. Supported via verified bank gateways.
                        </p>
                      </div>
                    )}

                    {/* Cash on Delivery (COD) Check program */}
                    <div
                      onClick={() => setDetails({ ...details, paymentMethod: 'cash_on_delivery' })}
                      className={`p-4.5 rounded-2xl border transition-all cursor-pointer ${
                        details.paymentMethod === 'cash_on_delivery'
                          ? 'bg-sky-50/50 border-sky-400 shadow-xs'
                          : 'bg-white border-gray-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="flex items-center gap-2 text-xs font-bold text-slate-800">
                          <Truck className="h-4 w-4 text-sky-600" /> Cash on Delivery (COD)
                        </span>
                        <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono">
                          CHECK KARO, PAY KARO
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-normal">
                        Order with 100% peace of mind. Our rider opens the parcel at your doorstep. Inspect your device first, then hand over payment!
                      </p>
                    </div>

                    {/* Easypaisa / NayaPay / JazzCash Mobile Wallet custom saving qist plan */}
                    <div
                      onClick={() => setDetails({ ...details, paymentMethod: 'mobile_wallet' })}
                      className={`p-4.5 rounded-2xl border transition-all cursor-pointer ${
                        details.paymentMethod === 'mobile_wallet'
                          ? 'bg-sky-50/50 border-sky-400 shadow-xs'
                          : 'bg-white border-gray-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="flex items-center gap-2 text-xs font-bold text-slate-800">
                          <Wallet className="h-4 w-4 text-sky-600" /> Mobile Wallet Custom Qist
                        </span>
                        <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono">
                          EASYPAISA / NAYAPAY / JAZZCASH
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 leading-normal mb-3">
                        Pay monthly qist or small deposits into our verified accounts. Submit matching account tracking number for instant auto-verification.
                      </p>

                      {/* Corporate Account Directory with Copy Actions */}
                      <div className="bg-white border border-gray-200/80 rounded-2xl p-3.5 space-y-2.5 shadow-3xs" onClick={(e) => e.stopPropagation()}>
                        <div className="text-[10px] uppercase font-black tracking-wider text-sky-800 font-mono flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-sky-600 rounded-full animate-ping"></span>
                          Official Qist Deposit Receivers
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {/* EasyPaisa card */}
                          <div className="bg-emerald-50/40 border border-emerald-150/60 p-3 rounded-xl flex flex-col justify-between">
                            <span className="text-[9px] font-bold text-emerald-800 block mb-1">EasyPaisa Account:</span>
                            <div className="flex items-center justify-between bg-white px-2 py-1 rounded-lg border border-emerald-100 font-mono text-xs font-extrabold text-slate-700">
                              <span>03316215263</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigator.clipboard.writeText('03316215263');
                                  setCopiedWallet('easypaisa');
                                  setTimeout(() => setCopiedWallet(null), 2000);
                                }}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white text-[8px] uppercase font-bold px-2 py-0.5 rounded transition-all"
                              >
                                {copiedWallet === 'easypaisa' ? 'Copied ✓' : 'Copy'}
                              </button>
                            </div>
                          </div>

                          {/* NayaPay card */}
                          <div className="bg-sky-50/40 border border-sky-150/60 p-3 rounded-xl flex flex-col justify-between">
                            <span className="text-[9px] font-bold text-sky-850 block mb-1">NayaPay Account:</span>
                            <div className="flex items-center justify-between bg-white px-2 py-1 rounded-lg border border-sky-100 font-mono text-xs font-extrabold text-slate-700">
                              <span>03482640090</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigator.clipboard.writeText('03482640090');
                                  setCopiedWallet('nayapay');
                                  setTimeout(() => setCopiedWallet(null), 2000);
                                }}
                                className="bg-sky-500 hover:bg-sky-600 text-white text-[8px] uppercase font-bold px-2 py-0.5 rounded transition-all"
                              >
                                {copiedWallet === 'nayapay' ? 'Copied ✓' : 'Copy'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Wallet inputs if selected */}
                      {details.paymentMethod === 'mobile_wallet' && (
                        <div className="mt-4 bg-white border border-gray-150 rounded-xl p-3.5 space-y-3.5 text-xs text-left" onClick={(e) => e.stopPropagation()}>
                          <div className="space-y-1">
                            <span className="block text-[10px] font-black uppercase tracking-wider text-gray-400 font-mono mb-1.5">Select Transfer Method</span>
                            <div className="flex flex-wrap gap-3">
                              <label className="flex items-center gap-2 font-bold text-gray-700 cursor-pointer text-[11px]">
                                <input
                                  type="radio"
                                  name="wallet"
                                  checked={details.selectedWalletType === 'easypaisa'}
                                  onChange={() => setDetails({ ...details, selectedWalletType: 'easypaisa' })}
                                  className="accent-emerald-500"
                                /> EasyPaisa (To 03316215263)
                              </label>
                              <label className="flex items-center gap-2 font-bold text-gray-700 cursor-pointer text-[11px]">
                                <input
                                  type="radio"
                                  name="wallet"
                                  checked={details.selectedWalletType === 'nayapay'}
                                  onChange={() => setDetails({ ...details, selectedWalletType: 'nayapay' })}
                                  className="accent-sky-500"
                                /> NayaPay (To 03482640090)
                              </label>
                              <label className="flex items-center gap-2 font-bold text-gray-700 cursor-pointer text-[11px]">
                                <input
                                  type="radio"
                                  name="wallet"
                                  checked={details.selectedWalletType === 'jazzcash'}
                                  onChange={() => setDetails({ ...details, selectedWalletType: 'jazzcash' })}
                                  className="accent-orange-500"
                                /> JazzCash / Other
                              </label>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                            <div>
                              <label className="block text-gray-500 font-semibold mb-1">Your Wallet Account Number</label>
                              <input
                                type="text"
                                value={details.walletAccountNumber || ''}
                                onChange={(e) => setDetails({ ...details, walletAccountNumber: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-2.5 py-2 font-mono"
                                placeholder="e.g. 03451234567"
                              />
                              {errors.walletAccountNumber && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.walletAccountNumber}</p>}
                            </div>

                            <div>
                              <label className="block text-gray-500 font-semibold mb-1">Duration Plans</label>
                              <select
                                value={details.walletMonths}
                                onChange={(e) => setDetails({ ...details, walletMonths: Number(e.target.value) })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-2.5 font-bold"
                              >
                                <option value="10">10 Months Plan Saver</option>
                                <option value="12">12 Months Plan Saver</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Installment breakdown receipt review panel */}
              <div className="md:col-span-5 space-y-6">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Summary & Terms</h3>
                
                <div className="bg-gray-50 rounded-2xl border border-gray-100 p-4.5 space-y-4 text-xs font-medium">
                  {details.paymentMethod === 'credit_card_qist' && bank && tenureOption && (
                    <div className="space-y-2.5">
                      <div className="bg-white border border-gray-100 p-3 rounded-xl flex justify-between font-bold">
                        <span className="text-gray-500">Duration:</span>
                        <span className="text-sky-600 font-mono">{details.selectedTenureMonths} Months Plan</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Monthly Installment:</span>
                        <span className="text-slate-900 font-extrabold font-mono">Rs. {totals.monthlyQist.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Processing Fee (Bank):</span>
                        <span className="text-slate-900 font-bold font-mono">Rs. {totals.procFee.toLocaleString()}</span>
                      </div>
                      {totals.markupAmount > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Bank Markup rate:</span>
                          <span className="text-amber-600 font-bold">+{totals.markupAmount.toLocaleString()} PKR</span>
                        </div>
                      )}
                    </div>
                  )}

                  {details.paymentMethod === 'mobile_wallet' && (
                    <div className="space-y-2.5">
                      <div className="bg-white border border-gray-100 p-3 rounded-xl flex justify-between font-bold">
                        <span className="text-gray-500">Duration:</span>
                        <span className="text-sky-600 font-mono">{details.walletMonths} Months Saver</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Saving Amount/Month:</span>
                        <span className="text-slate-900 font-extrabold font-mono hover:text-sky-600">Rs. {totals.monthlyQist.toLocaleString()}</span>
                      </div>
                    </div>
                  )}

                  {details.paymentMethod === 'cash_on_delivery' && (
                    <div className="space-y-2 text-center text-slate-700 bg-emerald-50/50 p-4 border border-emerald-100 rounded-xl">
                      <ShieldCheck className="h-6 w-6 text-emerald-600 mx-auto" />
                      <p className="font-extrabold text-[11px] text-emerald-800">Check Karo, Pay Karo Program Active</p>
                      <p className="text-[10px] text-slate-500">Pay Rs. {totals.principal.toLocaleString()} in Cash after box inspection!</p>
                    </div>
                  )}

                  <div className="border-t border-gray-200/50 pt-3 flex justify-between text-xs font-extrabold">
                    <span>Full Settlement cost:</span>
                    <span className="text-slate-900 font-mono text-sm">Rs. {totals.totalOrderCost.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    disabled={isOrdering}
                    onClick={handleSubmitOrder}
                    className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white py-3.5 px-4 rounded-xl text-xs font-extrabold text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-sky-100"
                  >
                    {isOrdering ? 'Processing Secured Order...' : 'Confirm Checkout & Order'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-xs font-bold text-center cursor-pointer"
                  >
                    Back to Address Details
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && successOrder && (
            <div className="text-center py-6 max-w-lg mx-auto space-y-6 animate-fade-in">
              <div className="bg-emerald-50 border border-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
              </div>

              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">Order Settle Placed Successfully!</h3>
                <p className="text-xs text-gray-500 font-medium">Your order ID is <span className="font-bold text-gray-800">{successOrder.orderId}</span></p>
              </div>

              {/* Receipt details */}
              <div className="bg-gray-50 border border-gray-100 rounded-3xl p-5 text-xs text-left space-y-3 font-medium">
                <div className="flex justify-between border-b border-gray-200/50 pb-2">
                  <span className="text-gray-400">Merchant:</span>
                  <span className="font-bold text-sky-600">QistHub Pakistan Inc</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Order Date:</span>
                  <span className="text-gray-800 font-bold">{successOrder.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Delivery Address:</span>
                  <span className="text-gray-800 font-bold">{successOrder.details.city}, {successOrder.details.province}</span>
                </div>
                
                {successOrder.details.paymentMethod === 'credit_card_qist' && (
                  <div className="flex justify-between bg-white border border-gray-100 p-2 rounded-lg text-[11px]">
                    <span className="text-gray-500">EMI Schedule:</span>
                    <span className="font-extrabold text-sky-600">Rs. {successOrder.totals.monthlyQist.toLocaleString()} x {successOrder.details.selectedTenureMonths} Mo</span>
                  </div>
                )}

                {successOrder.details.paymentMethod === 'mobile_wallet' && (
                  <div className="flex justify-between bg-white border border-gray-100 p-2 rounded-lg text-[11px]">
                    <span className="text-gray-500">Wallet deposit plan:</span>
                    <span className="font-extrabold text-sky-600">Rs. {successOrder.totals.monthlyQist.toLocaleString()} x {successOrder.details.walletMonths} Mo</span>
                  </div>
                )}

                {successOrder.details.paymentMethod === 'cash_on_delivery' && (
                  <div className="bg-emerald-50 border border-emerald-200/50 p-2.5 rounded-lg text-[10px] text-emerald-800 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Open Parcel Verification "Check Karo, Pay Karo" is active on delivery!</span>
                  </div>
                )}

                <div className="flex justify-between border-t border-gray-200 pt-3 text-sm font-extrabold">
                  <span>Grand Total Cost:</span>
                  <span className="text-slate-900 font-mono">Rs. {successOrder.totals.totalOrderCost.toLocaleString()}</span>
                </div>
              </div>

              {/* Expected Delivery details banner */}
              <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 flex gap-3 text-xs text-left text-sky-800">
                <Info className="h-5 w-5 text-sky-600 flex-shrink-0" />
                <div>
                  <p className="font-bold mb-0.5">Estimated Home Arrival</p>
                  <p className="font-medium text-sky-700">Expect your courier delivery with doorstep inspection active on <span className="font-bold">{successOrder.expectedDelivery}</span>. We will SMS tracking configurations shortly.</p>
                </div>
              </div>

              {successOrder.details.paymentMethod === 'mobile_wallet' && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col gap-2 text-xs text-left text-amber-900 shadow-3xs">
                  <div className="flex gap-2 items-start">
                    <Wallet className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold text-[12px] uppercase tracking-wide">Monthly Qist Submission Instructions</p>
                      <p className="font-medium text-amber-800 mt-1">
                        Please submit your active monthly installment / downpayment of <span className="font-black text-slate-905">Rs. {successOrder.totals.monthlyQist.toLocaleString()}</span> directly to either of our verified accounts:
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
                    <div className="bg-white p-2.5 rounded-lg border border-amber-200">
                      <span className="text-[10px] font-semibold text-gray-500 block">EasyPaisa Account:</span>
                      <div className="flex justify-between items-center mt-1 font-mono">
                        <span className="font-black text-slate-800 text-[11px]">03316215263</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText('03316215263');
                            setCopiedWallet('success_ep');
                            setTimeout(() => setCopiedWallet(null), 2000);
                          }}
                          className="text-[9px] bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-sans font-extrabold"
                        >
                          {copiedWallet === 'success_ep' ? 'Copied ✓' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg border border-amber-200">
                      <span className="text-[10px] font-semibold text-gray-500 block">NayaPay & SadaPay Account:</span>
                      <div className="flex justify-between items-center mt-1 font-mono">
                        <span className="font-black text-slate-800 text-[11px]">03482640090</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText('03482640090');
                            setCopiedWallet('success_np');
                            setTimeout(() => setCopiedWallet(null), 2000);
                          }}
                          className="text-[9px] bg-sky-50 hover:bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded font-sans font-extrabold"
                        >
                          {copiedWallet === 'success_np' ? 'Copied ✓' : 'Copy'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-amber-700 font-bold mt-1.5">
                    * Kindly capture a screenshot of your transfer receipt and send it to us via WhatsApp at <span className="font-mono text-slate-900 underline">03316215263</span> or <span className="font-mono text-slate-900 underline">03482640090</span> to ensure instant order approval and quick tracking assignment.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onOrderSuccess();
                  onClose();
                }}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-xl text-xs font-extrabold cursor-pointer transition-all"
              >
                Continue Traveling
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
