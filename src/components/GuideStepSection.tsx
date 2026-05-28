import React from 'react';
import { ShieldCheck, Truck, CreditCard, Landmark, HelpCircle, CheckCircle } from 'lucide-react';

export default function GuideStepSection() {
  const steps = [
    {
      icon: <Landmark className="h-6 w-6 text-sky-600" />,
      title: "1. Select Bank / Duration",
      description: "Pick your preferred bank partner (Alfalah, MCB, Silkbank, UBL, HBL) and tenure. You can customize upfront downpayment to matches your monthly budget!"
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-sky-600" />,
      title: "2. Installment Setup",
      description: "The chosen installment schedule is activated. Don't worry, 0% interest is calculated, and billing is processed monthly!"
    },
    {
      icon: <Truck className="h-6 w-6 text-sky-600" />,
      title: "3. Doorstep Verification",
      description: "Courier reaches your home inside Karachi, Lahore, Islamabad or rawalpindi. Secure doorstep open parcel verification 'Check Karo, Pay Karo' opens block safely!"
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-sky-600" />,
      title: "4. Release Limit",
      description: "As each monthly bank installment is cleared safely over the selected duration, your outstanding installment balance decreases incrementally!"
    }
  ];

  const faqs = [
    {
      q: "How does the bank 0% Interest Installment Plan work?",
      a: "Our interest-free bank installment plans are backed strictly by partnering accounts from Bank Alfalah, MCB, Silkbank, UBL, and HBL. We also support direct mobile wallets (EasyPaisa / NayaPay / SadaPay) for custom manual Qist monthly payments, making installments accessible to everyone!"
    },
    {
      q: "How does the 'Check Karo, Pay Karo' open parcel program work?",
      a: "This is our signature delivery assurance program. When the rider delivers your item, you are allowed to open the shipping box, inspect the seals, check the IMEI certification, and confirm the device is flawless before handing over payments or signing papers!"
    },
    {
      q: "Are there any hidden markups or interest charges?",
      a: "No! If you see a '0% Interest Plan' badge, we do not charge markups. The only additional bank charge is a one-time processing fee (usually Rs. 500 - Rs. 1,500) that partnering banks deduct on your first monthly statement."
    },
    {
      q: "Can I make standard Down Payments manually to lower rates?",
      a: "Absolutely! Our active sliders let you deposit custom PKR cash upfront as down payment. This reduces the remaining loan amount converted, reducing monthly qists."
    }
  ];

  return (
    <div className="space-y-12 max-w-5xl mx-auto my-6 px-4">
      {/* Upper header step block */}
      <div className="text-center space-y-3">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">How QistHub Installments Work</h2>
        <p className="text-xs text-gray-500 font-medium max-w-2xl mx-auto">
          We bridge Pakistan's top banks and PriceOye style open delivery checking under simple, transparent, and completely zero-percent frameworks.
        </p>
      </div>

      {/* Grid steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((st, i) => (
          <div key={i} className="bg-white rounded-3xl border border-gray-150 p-6 flex flex-col justify-between hover:border-sky-300 transition-all shadow-xs">
            <div>
              <div className="bg-sky-50 text-sky-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
                {st.icon}
              </div>
              <h3 className="font-bold text-slate-800 text-sm mb-2">{st.title}</h3>
              <p className="text-xs text-gray-500 leading-normal">{st.description}</p>
            </div>
            <div className="text-[10px] text-gray-300 font-mono font-black mt-4 text-right">0{i+1}</div>
          </div>
        ))}
      </div>

      {/* Secure Aggregator Banner */}
      <div className="bg-gradient-to-tr from-sky-600 to-sky-500 rounded-3xl p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 Max-w-xl">
          <div className="flex items-center gap-1.5 bg-sky-200/20 px-2 py-0.5 rounded-md w-fit text-[10px] font-bold text-sky-100 font-mono leading-none tracking-widest uppercase mb-1">
            <ShieldCheck className="h-3.5 w-3.5" /> SECURED INTEGRATORS
          </div>
          <h3 className="text-md font-black">Powered by payment aggregators: Safepay, PayFast, & Simpaisa</h3>
          <p className="text-[11px] text-sky-100 font-medium opacity-90 leading-normal">
            Every installment block or wallet down payment is verified by 256-bit encrypted authentication portals, matching direct guidelines issued by the State Bank of Pakistan. No sensitive details are stored.
          </p>
        </div>

        <div className="flex gap-4 items-center flex-wrap">
          <span className="text-xs font-bold leading-none py-1.5 px-3 bg-white/10 rounded-lg">Safepay Gate</span>
          <span className="text-xs font-bold leading-none py-1.5 px-3 bg-white/10 rounded-lg">PayFast API</span>
          <span className="text-xs font-bold leading-none py-1.5 px-3 bg-white/10 rounded-lg">Simpaisa Portal</span>
        </div>
      </div>

      {/* FAQs list */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono text-center mb-8 flex items-center justify-center gap-1">
          <HelpCircle className="h-4 w-4" /> Frequently Answered Questions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((f, i) => (
            <div key={i} className="bg-gray-55/40 border border-gray-100 rounded-3xl p-5.5 space-y-2">
              <h4 className="font-bold text-slate-800 text-sm leading-snug">{f.q}</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
