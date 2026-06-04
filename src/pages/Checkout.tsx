/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CreditCard, 
  Wallet, 
  ArrowLeft, 
  CheckCircle, 
  Download, 
  FileCheck, 
  RefreshCw, 
  ShieldAlert,
  Loader2,
  Terminal,
  FileText
} from 'lucide-react';

export default function Checkout() {
  const { 
    cart, 
    getCartSubtotal, 
    getCartDiscount, 
    getCartTotal, 
    user, 
    createOrder, 
    setView 
  } = useApp();

  // Checkout inputs
  const [fullName, setFullName] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('Cyber Plaza Hangar-42');
  const [city, setCity] = useState('Obsidian Metropolis');
  const [country, setCountry] = useState('Sector Cyber-01');
  const [zip, setZip] = useState('VAULT-8951');

  // Payment Selection inputs
  const [paymentMethod, setPaymentMethod] = useState<'credits' | 'card'>('credits');
  const [cardNumber, setCardNumber] = useState('4200 8500 9000 1200');
  const [expiry, setExpiry] = useState('09/29');
  const [cvc, setCvc] = useState('895');

  // Loader & Receipt success displays
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLog, setSubmitLog] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<any | null>(null);

  if (cart.length === 0 && !submittedOrder) {
    return (
      <div className="pt-40 text-center text-white px-4">
        <ShieldAlert className="w-12 h-12 text-neon-purple mx-auto mb-4 animate-bounce" />
        <h3 className="font-display font-black text-xl mb-2 uppercase">Your Terminal Cart is Empty</h3>
        <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6 leading-relaxed">No elements exist in the checkout cache. Please navigate to the market to compile components.</p>
        <button 
          onClick={() => setView('marketplace')} 
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase transition"
        >
          Enter Marketplace
        </button>
      </div>
    );
  }

  const subtotal = getCartSubtotal();
  const discount = getCartDiscount();
  const total = getCartTotal();

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Verify Credits balance if paymentMethod is selected as credits
    if (paymentMethod === 'credits' && user && user.balance < total) {
      alert(`INSUFFICIENT BALANCE IN CREDITS: Your wallet holds $${user.balance.toFixed(2)}, but total cost is $${total.toFixed(2)}. Please switch payment standard to Credit Card or fund balance in settings!`);
      return;
    }

    setIsSubmitting(true);
    setSubmitLog('VALIDATING SECURE METROPOLIS LINK...');

    // Simulate animated step logging for gaming flair
    setTimeout(() => {
      setSubmitLog('AUTHENTICATING COSMIC TRANSACTION KEYS...');
      setTimeout(() => {
        setSubmitLog('WRITING SECURE CRYPTO RECEIPTS BLOCK...');
        setTimeout(() => {
          const finalPayMethod = paymentMethod === 'credits' ? 'Credits Balance' : 'Visa Debit (Secure Block)';
          const billingInfo = { fullName, email, address, city, country, zip };
          
          const order = createOrder(billingInfo, finalPayMethod);
          if (order) {
            setSubmittedOrder(order);
          }
          setIsSubmitting(false);
        }, 600);
      }, 600);
    }, 600);
  };

  const getLicenseMultiplier = (tier: string): number => {
    if (tier === 'Commercial') return 2.5;
    if (tier === 'Studio') return 5.0;
    return 1.0;
  };

  // SUCCESS INVOICE RECEIPT SCREEN
  if (submittedOrder) {
    return (
      <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto z-10 flex flex-col items-center">
        
        {/* Animated glowing check circle */}
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.3)] animate-pulse">
          <CheckCircle className="w-8 h-8" />
        </div>

        <h1 className="font-display font-black text-2xl md:text-4xl text-white text-center uppercase tracking-wide mb-1">
          TRANSACTION COMPLETED SECURED
        </h1>
        <p className="text-xs text-gray-400 text-center max-w-sm mb-10 leading-relaxed font-mono uppercase tracking-wider">
          ORDER ACQUIRED. Digital keys generated in database vault.
        </p>

        {/* Cyber Digital Invoice Receipt Form */}
        <div className="w-full rounded-2xl border border-white/10 bg-[#0b0b0f] p-6 md:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col">
          
          {/* Aesthetic grid overlay */}
          <div className="absolute inset-0 animated-grid opacity-[0.1] pointer-events-none" />

          {/* Receipt headers details */}
          <div className="border-b border-white/5 pb-5 mb-6 relative z-10 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-mono text-gray-400">
            <div>
              <span className="text-[10px] text-gray-500 uppercase block">RECEIPT REFERENCE</span>
              <span className="text-white font-bold text-sm tracking-wide">{submittedOrder.orderNumber}</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 uppercase block">DECRYPTION TIMESTAMP</span>
              <span className="text-white font-bold">{submittedOrder.date} / SECURE-SSL</span>
            </div>
          </div>

          {/* List items bought */}
          <div className="flex flex-col gap-4 mb-6 relative z-10">
            <span className="text-[10px] font-bold text-gray-500 font-mono uppercase tracking-widest block mb-1">ACQUIRED CHASSIS</span>
            {submittedOrder.items?.map((item: any) => (
              <div key={item.productId} className="flex items-center gap-4 bg-black/40 border border-white/5 rounded-xl p-4">
                <img src={item.productImage} alt={item.productTitle} className="w-11 h-11 rounded object-cover border border-white/10 flex-shrink-0" referrerPolicy="no-referrer" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white tracking-wide truncate uppercase">{item.productTitle}</h4>
                  <span className="text-[9px] font-bold font-mono tracking-wider text-neon-cyan bg-neon-cyan/5 px-2 py-0.5 rounded border border-neon-cyan/20 uppercase mt-1 inline-block">
                    {item.license} License Key
                  </span>
                </div>
                <div className="text-right text-xs font-mono text-white">
                  <span>${item.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Financial calculations */}
          <div className="border-t border-b border-white/5 py-4 mb-6 relative z-10 grid grid-cols-3 gap-4 text-center font-mono text-xs text-gray-400">
            <div className="flex flex-col">
              <span className="text-gray-500 text-[9px] uppercase mb-1">AGGREGATE SUB</span>
              <span className="text-white">${submittedOrder.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex flex-col border-x border-white/5">
              <span className="text-gray-500 text-[9px] uppercase mb-1">COUPON REBATE</span>
              <span className="text-neon-purple">-${submittedOrder.discount.toFixed(2)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-[9px] uppercase mb-1">NET SECURED</span>
              <span className="text-glow font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">${submittedOrder.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Secret immediate Download button panel with key */}
          <div className="p-4 rounded-xl bg-neon-cyan/5 border border-neon-cyan/20 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10 mb-2">
            <div className="text-left w-full md:w-auto">
              <span className="text-[10px] text-gray-400 font-mono uppercase block">DECRYPTION ENVELOPE SHA1 TOKEN</span>
              <span className="text-xs text-neon-cyan font-mono font-bold select-all">{submittedOrder.downloadToken}</span>
            </div>
            <button 
              onClick={() => setView('dashboard')}
              className="w-full md:w-auto py-2.5 px-4 rounded-lg bg-neon-cyan text-obsidian text-xs font-black tracking-widest uppercase flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer hover:opacity-95 transition-opacity"
            >
              <Download className="w-4 h-4" />
              <span>ACCESS DOWNLOAD BIN</span>
            </button>
          </div>

        </div>

        <button
          onClick={() => setView('marketplace')}
          className="mt-8 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit receipt to core repository</span>
        </button>

      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto z-10 flex flex-col">

      {/* Return triggers */}
      <button 
        onClick={() => setView('marketplace')}
        className="self-start inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-neon-cyan mb-8 uppercase tracking-wider font-semibold cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to core repository</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COMPILER FORM: BILLING & PAYMENT FORM */}
        <form onSubmit={handleCheckoutSubmit} className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Billing Form box */}
          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 backdrop-blur-md text-left flex flex-col gap-4">
            <h3 className="font-display font-black text-sm text-white uppercase tracking-wider border-b border-white/10 pb-2 mb-2 flex items-center gap-1">
              <FileCheck className="w-4.5 h-4.5 text-neon-purple" /> 1. Ingress Billing Coordinates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="flex flex-col gap-1.5">
                <span className="text-gray-500 uppercase">FULL NAME / IGN:</span>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-gray-500 uppercase">INGRESS SECRET EMAIL:</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-gray-500 uppercase">STREET ADDRESS:</span>
                <input 
                  type="text" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-gray-500 uppercase">METROPOLIS CITY:</span>
                <input 
                  type="text" 
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1.5">
                  <span className="text-gray-500 uppercase">SECTOR:</span>
                  <input 
                    type="text" 
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                    className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-sans"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-gray-500 uppercase">ZIP INDEX:</span>
                  <input 
                    type="text" 
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    required
                    className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-sans"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Payment Selection Box */}
          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 backdrop-blur-md text-left flex flex-col gap-4">
            <h3 className="font-display font-black text-sm text-white uppercase tracking-wider border-b border-white/10 pb-2 mb-2 flex items-center gap-1">
              <CreditCard className="w-4.5 h-4.5 text-neon-cyan" /> 2. Settlement Interface Method
            </h3>

            {/* Toggle tabs */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('credits')}
                className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                  paymentMethod === 'credits' 
                    ? 'border-neon-cyan bg-neon-cyan/5 text-white' 
                    : 'border-white/5 bg-black/40 text-gray-400 hover:border-gray-800'
                }`}
              >
                <Wallet className="w-5 h-5 text-neon-cyan mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider">Aether Account Credits</span>
                  {user ? (
                    <span className="text-[10px] text-gray-400 font-mono mt-0.5">Secure holds: ${user.balance.toFixed(2)}</span>
                  ) : (
                    <span className="text-[10px] text-red-400 mt-0.5">Sign in to check holds balance</span>
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                  paymentMethod === 'card' 
                    ? 'border-neon-purple bg-neon-purple/5 text-white' 
                    : 'border-white/5 bg-black/40 text-gray-400 hover:border-gray-800'
                }`}
              >
                <CreditCard className="w-5 h-5 text-neon-purple mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider">Secure Credit Card</span>
                  <span className="text-[10px] text-gray-400 font-mono mt-0.5">SSL Decrypt Processor</span>
                </div>
              </button>
            </div>

            {/* Credit Card text Inputs */}
            {paymentMethod === 'card' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono pt-2 border-t border-white/5">
                <div className="flex flex-col gap-1.5 sm:col-span-3">
                  <span className="text-gray-500 uppercase">SSL CARD NUMBER INTEGRATION:</span>
                  <input 
                    type="text" 
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    placeholder="4200 8500 9000 1200"
                    className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-gray-500 uppercase">EXPIRY CYCLE:</span>
                  <input 
                    type="text" 
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    required
                    placeholder="MM/YY"
                    className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-mono text-center"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-gray-500 uppercase">CVC DIGITS:</span>
                  <input 
                    type="text" 
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    required
                    placeholder="895"
                    maxLength={4}
                    className="bg-black border border-white/5 rounded-lg py-2.5 px-3 text-white text-xs font-mono text-center"
                  />
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-[9px] text-gray-500 flex items-center leading-normal">
                  Our credit card gateways feature full AES end-to-end sandbox shielding.
                </div>
              </div>
            )}

            {paymentMethod === 'credits' && (
              <div className="p-3 bg-neon-cyan/5 border border-neon-cyan/15 rounded-xl text-xs text-gray-300 leading-relaxed font-mono">
                <p>Settlement completes immediately by reducing holds in your wallet profile balance.</p>
                {user && user.balance < total && (
                  <p className="text-red-400 font-bold mt-1 uppercase">★ WARNING: Insufficient credits! Swich to Credit Card standard or complete profile settings balance deposit.</p>
                )}
              </div>
            )}

          </div>

          {/* Checkout submission buttons */}
          <div className="relative">
            {isSubmitting ? (
              <div className="p-5 bg-black/80 border border-white/10 rounded-xl flex items-center justify-center gap-3 text-xs font-mono text-white select-none">
                <Loader2 className="w-5 h-5 text-neon-cyan animate-spin" />
                <span className="text-glow tracking-widest">{submitLog}</span>
              </div>
            ) : (
              <button 
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-black uppercase tracking-widest text-center shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer glowing-button-purple"
              >
                <span>EXECUTE PAYMENT TRANSACTION TERMINAL</span>
              </button>
            )}
          </div>

        </form>

        {/* RIGHT HAND COLUMN: ORDER CART RECEIPTS */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 backdrop-blur-md text-left flex flex-col gap-4">
            
            <h3 className="font-display font-black text-sm text-white uppercase tracking-wider border-b border-white/10 pb-2 mb-2 flex items-center gap-1">
              <FileText className="w-4.5 h-4.5 text-neon-pink" /> Cart Items Summary
            </h3>

            {/* Scroll item list */}
            <div className="flex flex-col gap-3.5 max-h-[350px] overflow-y-auto pr-1">
              {cart.map((item) => {
                const unitPrice = item.product.price * getLicenseMultiplier(item.selectedLicense);
                return (
                  <div key={`${item.product.id}-${item.selectedLicense}`} className="flex items-center gap-3.5 border-b border-white/5 pb-3">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-10 h-10 rounded object-cover border border-white/10 flex-shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-white tracking-wide truncate">{item.product.title}</h4>
                      <p className="text-[9px] text-gray-500 font-mono mt-0.5">{item.selectedLicense} License x {item.quantity}</p>
                    </div>
                    <span className="text-xs font-mono font-bold text-white">${(unitPrice * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}
            </div>

            {/* Calculations summaries */}
            <div className="flex flex-col gap-2.5 pt-2 border-t border-white/5 font-mono text-xs text-gray-400">
              <div className="flex justify-between">
                <span>SUB-AGGREGATE:</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-neon-purple">
                  <span>DEDUCT COUPON REBATE:</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold border-t border-white/5 pt-2.5">
                <span className="text-neutral-300 font-sans tracking-wide">SECURE TOTAL COST:</span>
                <span className="text-glow text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan font-mono text-lg font-black">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Core credentials info tags banner */}
            <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-[9px] text-gray-500 leading-normal flex items-start gap-2">
              <Terminal className="w-3.5 h-3.5 text-neon-purple flex-shrink-0 mt-0.5" />
              <span>Checking SSL sequence. Transaction executes using 256-bit bank standard envelope protocols. Download key emits immediately in Dashboard panel.</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
