import React, { useState } from 'react';
import { BANK_PLANS } from '../data';
import { BankPlan, TenureOption } from '../types';
import { CreditCard, Calculator, Info, ShieldCheck, Landmark } from 'lucide-react';

export default function InstallmentCalculator() {
  const [amount, setAmount] = useState<number>(120000);
  const [selectedBankId, setSelectedBankId] = useState<string>('alfalah');
  const [customInput, setCustomInput] = useState<string>('120000');

  const selectedBank = BANK_PLANS.find(b => b.id === selectedBankId) || BANK_PLANS[0];

  const presets = [
    { label: 'Redmi Note', value: 65000 },
    { label: 'Core i5 Laptop', value: 135000 },
    { label: 'MacBook Air', value: 298999 },
    { label: 'Galaxy S24 Ultra', value: 349999 },
    { label: 'iPhone 15 Pro Max', value: 364999 },
  ];

  const handleAmountChange = (val: number) => {
    setAmount(val);
    setCustomInput(val.toString());
  };

  const handleTextChange = (text: string) => {
    setCustomInput(text);
    const parsed = parseInt(text.replace(/,/g, ''), 10);
    if (!isNaN(parsed) && parsed > 0) {
      setAmount(parsed);
    }
  };

  // Monthly breakdown calculator
  const getCalculation = (tenure: TenureOption) => {
    const principal = amount;
    // Interest markup in Pakistan: generally standard flat monthly mark-up calculation OR annual percentage
    // For local banks on installments, a flat markup (interestRate) is added per month of the loan duration.
    const monthlyMarkupAmount = (principal * (tenure.interestRate / 100));
    const totalMarkupAmount = monthlyMarkupAmount * tenure.months;
    const totalPayable = principal + totalMarkupAmount;
    const monthlyPayment = Math.round(totalPayable / tenure.months);
    const firstMonthExtra = tenure.processingFee; // paid once inside first statement
    
    return {
      monthlyPayment,
      totalMarkupAmount,
      totalPayable,
      firstMonthExtra
    };
  };

  const isAmountValid = amount >= selectedBank.minAmount && amount <= selectedBank.maxAmount;

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50 p-6 md:p-8 max-w-4xl mx-auto my-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-sky-50 text-sky-600 p-3 rounded-2xl">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">EMI Smart Calculator</h2>
            <p className="text-xs text-gray-500">Calculate easy monthly install rates with 0% plans & interest breakdowns</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs px-3 py-1.5 rounded-xl font-medium w-fit">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>Verified Zero-Interest Plans Available</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: input actions & presets */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 font-mono">
              Product Amount (PKR)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold font-mono">Rs.</span>
              <input
                type="text"
                value={customInput}
                onChange={(e) => handleTextChange(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-sky-500 rounded-2xl py-4.5 pl-12 pr-4 text-xl font-extrabold text-gray-900 outline-none transition-all font-mono"
                placeholder="Enter custom price"
              />
            </div>
          </div>

          {/* Presets */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2.5 font-mono">
              Quick Price Presets
            </label>
            <div className="flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleAmountChange(preset.value)}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    amount === preset.value
                      ? 'bg-sky-600 text-white border-transparent'
                      : 'bg-white text-gray-600 border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bank selector */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2.5 font-mono">
              Select Credit Card Bank
            </label>
            <div className="grid grid-cols-2 xs:grid-cols-2 gap-2">
              {BANK_PLANS.map((bank) => (
                <button
                  key={bank.id}
                  type="button"
                  onClick={() => setSelectedBankId(bank.id)}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer ${
                    selectedBankId === bank.id
                      ? 'bg-sky-50 border-sky-300 text-sky-700 shadow-xs'
                      : 'bg-white border-gray-100 hover:border-gray-200 text-gray-600'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-100 to-gray-50 flex items-center justify-center font-extrabold text-xs text-gray-700 font-mono tracking-tight shadow-xs border border-gray-100">
                    {bank.logo}
                  </div>
                  <span className="text-xs font-bold leading-none">{bank.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: schedules and educational widget */}
        <div className="lg:col-span-7 space-y-6">
          {!isAmountValid ? (
            <div className="bg-yellow-50 text-yellow-800 border border-yellow-100 rounded-3xl p-6 text-sm text-center">
              <Landmark className="h-10 w-10 text-yellow-500 mx-auto mb-3" />
              <p className="font-bold mb-1">Limit Restriction Alert</p>
              <p className="text-xs">
                {selectedBank.name} installment plan requires product totals between{' '}
                <span className="font-bold">Rs. {selectedBank.minAmount.toLocaleString()}</span> and{' '}
                <span className="font-bold">Rs. {selectedBank.maxAmount.toLocaleString()}</span>. Please adjust your price.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">
                Available Installment Options for {selectedBank.name}
              </h3>

              <div className="space-y-3">
                {selectedBank.tenures.map((tenure) => {
                  const calc = getCalculation(tenure);
                  const isZeroPercent = tenure.interestRate === 0;

                  return (
                    <div
                      key={tenure.months}
                      className="group relative bg-gray-50 hover:bg-white hover:border-sky-300 border border-gray-100 transition-all rounded-2xl p-4.5 flex items-center justify-between gap-4"
                    >
                      {/* Left: Duration badge & interest marker */}
                      <div className="flex items-center gap-3">
                        <div className="bg-sky-600 text-white rounded-xl py-2 px-3.5 text-center flex-shrink-0 shadow-sm shadow-sky-100">
                          <span className="block text-lg font-black font-mono leading-none">{tenure.months}</span>
                          <span className="text-[9px] font-bold uppercase tracking-wider block">Months</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-extrabold text-gray-900">
                              Rs. {calc.monthlyPayment.toLocaleString()}
                            </span>
                            <span className="text-xs text-gray-500 font-mono">/ Month</span>
                          </div>
                          
                          <div className="flex items-center gap-1.5 mt-1">
                            {isZeroPercent ? (
                              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase font-mono">
                                0% Interest EMI
                              </span>
                            ) : (
                              <span className="bg-amber-50 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono">
                                {tenure.interestRate}% Markup/Mo
                              </span>
                            )}
                            <span className="text-[10px] text-gray-400">
                              Proc. Fee: Rs. {tenure.processingFee}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Total payment summary */}
                      <div className="text-right">
                        <span className="block text-[10px] font-bold text-gray-400 font-mono uppercase">Total Settle</span>
                        <span className="text-sm font-extrabold text-gray-800 font-mono">
                          Rs. {calc.totalPayable.toLocaleString()}
                        </span>
                        {calc.totalMarkupAmount > 0 && (
                          <span className="block text-[9px] text-amber-600 font-medium">
                            + Rs. {calc.totalMarkupAmount.toLocaleString()} Markup Content
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pakistani bank installment allocation education */}
              <div className="bg-sky-50 border border-sky-100/50 rounded-2xl p-4 flex gap-3 text-xs text-sky-800">
                <Info className="h-5 w-5 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold mb-1">Standard Pakistan Bank EMI Rule</p>
                  <p className="leading-relaxed font-normal">
                    The partnering bank will process the <span className="font-bold">full purchase amount (Rs. {amount.toLocaleString()})</span> on your bank account for installments on the day of checkout. 
                    This plan decreases monthly as you submit your installment dues. Only a one-time processing fee represents extra initial charge on your first bill!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
