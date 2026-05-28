import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, CheckCircle, HelpCircle, Clipboard, CreditCard } from 'lucide-react';
import { PastOrder } from '../types';

// Custom beautifully proportioned path for the official WhatsApp logo
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={props.className}
    style={props.style}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [orderId, setOrderId] = useState<string>('');
  const [recentOrders, setRecentOrders] = useState<PastOrder[]>([]);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Load user orders from local storage to auto-assist with Order ID tagging
  useEffect(() => {
    const loadOrders = () => {
      try {
        const stored = localStorage.getItem('qisthub_orders');
        if (stored) {
          const parsed: PastOrder[] = JSON.parse(stored);
          setRecentOrders(parsed);
          
          // Auto-fill with the most recent order ID if available
          if (parsed.length > 0) {
            setOrderId(parsed[parsed.length - 1].orderId);
          }
        }
      } catch (e) {
        console.error("Failed to read user orders in WhatsApp utility:", e);
      }
    };

    // Load initially
    loadOrders();

    // Setup an interval or simple storage event check to keep sync active
    const interval = setInterval(loadOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  // Handle outside click to close popover
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const supportNumber = '923482640090'; // 03482640090 formatted for global WhatsApp API links

  // Construct dynamic verified request message
  const textMessage = `Assalamu Alaikum QistHub Support. I have placed an installment order and would like to manually verify my payment.

Order ID: ${orderId ? orderId.toUpperCase().trim() : '[Not Specified]'}
Status: Ready for receipt submission.

Please verify and activate my queue. Thank you.`;

  const encodedMessage = encodeURIComponent(textMessage);
  const whatsappUrl = `https://wa.me/${supportNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-24 z-50 flex flex-col items-end" ref={popoverRef}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="mb-3 bg-white border border-slate-100 rounded-3xl shadow-2xl w-80 sm:w-88 overflow-hidden flex flex-col pointer-events-auto"
          >
            {/* Popover Header */}
            <div className="bg-emerald-600 text-white p-4.5 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="bg-white/15 p-1.5 rounded-xl">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-wide leading-none uppercase">WhatsApp Verification</h4>
                  <span className="text-[9px] text-emerald-100 font-bold block mt-1 tracking-wider">Manual Payment Audit</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content Form Body */}
            <div className="p-4.5 space-y-4">
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                Did you complete your SadaPay, NayaPay, EasyPaisa, or direct bank transfer? Send your receipt along with your Order ID below to <strong className="text-slate-700">0348-2640090</strong> for immediate approval.
              </p>

              {/* Order Selection Helpers */}
              {recentOrders.length > 0 && (
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-slate-400 font-black font-mono block">
                    Quick-select Recent Order:
                  </label>
                  <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto pr-1">
                    {recentOrders.map((ord) => (
                      <button
                        key={ord.orderId}
                        onClick={() => setOrderId(ord.orderId)}
                        className={`text-[10px] font-bold px-2 py-1 rounded-lg transition-all border flex items-center gap-1 cursor-pointer ${
                          orderId === ord.orderId
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100'
                        }`}
                      >
                        <CheckCircle className={`h-3 w-3 ${orderId === ord.orderId ? 'text-emerald-650' : 'text-slate-300'}`} />
                        {ord.orderId}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Manual input */}
              <div className="space-y-1.5">
                <label htmlFor="wa-order-id" className="text-[10px] uppercase tracking-wider text-slate-450 font-black font-mono block">
                  Reference Order ID:
                </label>
                <div className="relative">
                  <input
                    id="wa-order-id"
                    type="text"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="e.g. QH-PK-123456"
                    className="w-full text-xs font-mono font-bold px-3.5 py-2.5 bg-slate-50 border border-slate-250/70 rounded-xl outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-250 transition-all uppercase"
                  />
                </div>
              </div>

              {/* Message Box Preview */}
              <div className="bg-slate-50 border border-slate-150/30 rounded-xl p-3 space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-black font-mono block">
                  Prefilled Message Preview:
                </span>
                <p className="text-[10px] font-medium text-slate-600 whitespace-pre-line leading-relaxed italic bg-white p-2 border border-slate-100 rounded-lg">
                  {textMessage}
                </p>
              </div>

              {/* Action Submit */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 px-4 rounded-xl text-center shadow-md shadow-emerald-100 transition-all text-xs flex items-center justify-center gap-2 cursor-pointer border border-emerald-550"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 text-white fill-white" />
                <span>Verify on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Button Trigger */}
      <button
        type="button"
        id="whatsapp-floating-trigger"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-4.5 shadow-2x flex items-center justify-center cursor-pointer transition-all hover:scale-105 border border-white/20 relative shadow-2xl group"
        title="WhatsApp Support Verification"
      >
        <WhatsAppIcon className="h-6 w-6 text-white fill-white" />
        <span className="absolute -top-1 -right-1 bg-sky-400 h-3 w-3 rounded-full border border-white animate-pulse"></span>
        <span className="absolute right-full mr-3 bg-slate-950 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          WhatsApp Support 
        </span>
      </button>
    </div>
  );
}
