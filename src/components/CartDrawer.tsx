/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingCart, 
  ArrowRight, 
  Gift, 
  TicketCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    getCartSubtotal, 
    getCartDiscount, 
    getCartTotal,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    setView
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    if (!couponInput) return;

    const res = applyCouponCode(couponInput);
    if (res.success) {
      setCouponSuccess(res.message);
      setCouponInput('');
    } else {
      setCouponError(res.message);
    }
  };

  const getLicenseMultiplier = (tier: string): number => {
    if (tier === 'Commercial') return 2.5;
    if (tier === 'Studio') return 5.0;
    return 1.0;
  };

  const handleGoToCheckout = () => {
    onClose();
    setView('checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay Blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 cursor-pointer"
          />

          {/* Cart Slider Shell */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-obsidian border-l border-white/5 z-50 shadow-[0_0_50px_rgba(0,0,0,0.85)] flex flex-col"
          >
            {/* Header section */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-void-dark/80">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-neon-purple text-glow" />
                <h2 className="font-display font-extrabold text-white text-lg tracking-wide uppercase">Operational Cart</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-gray-500 hover:text-white transition-all text-gray-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart item listing list */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 mb-4 animate-bounce">
                    <ShoppingCart className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-gray-300 text-base">Your cart is empty</h3>
                  <p className="text-xs text-gray-500 max-w-xs mt-1 leading-relaxed">Please navigate to the marketplace to add state-of-the-art digital assets to AetherVault.</p>
                  <button 
                    onClick={() => { onClose(); setView('marketplace'); }}
                    className="mt-6 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-neon-purple/50 text-white text-xs font-bold uppercase transition-all cursor-pointer"
                  >
                    Browse Market
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const unitPrice = item.product.price * getLicenseMultiplier(item.selectedLicense);
                  const totalItemPrice = unitPrice * item.quantity;
                  return (
                    <div 
                      key={`${item.product.id}-${item.selectedLicense}`}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex gap-4 hover:border-white/10 transition-colors"
                    >
                      {/* Product display thumbnail */}
                      <div className="w-16 h-16 rounded-lg overflow-hidden border border-white/10 bg-void-dark/50 flex-shrink-0">
                        <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>

                      {/* Info & quantity inputs */}
                      <div className="flex-1 flex flex-col min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-white tracking-wide truncate">{item.product.title}</h4>
                          <button 
                            onClick={() => removeFromCart(item.product.id, item.selectedLicense)}
                            className="text-gray-500 hover:text-red-400 p-0.5 transition-colors cursor-pointer"
                            title="Remove completely"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* License Badge */}
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-neon-cyan bg-neon-cyan/5 border border-neon-cyan/20 px-1.5 py-0.5 rounded">
                            {item.selectedLicense} License
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">
                            ${unitPrice.toFixed(2)}/u
                          </span>
                        </div>

                        {/* Quantity and Total Price segment */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-1 border border-white/5 bg-black/40 rounded-lg p-0.5">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedLicense)}
                              className="w-5 h-5 rounded-md flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-mono font-bold text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedLicense)}
                              className="w-5 h-5 rounded-md flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>

                          <span className="text-xs font-bold text-white font-mono text-glow">
                            ${totalItemPrice.toFixed(2)}
                          </span>
                        </div>

                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Calculations and Coupon inputs */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-void-dark/90 flex flex-col gap-4">
                
                {/* Coupon adding widget */}
                {!appliedCoupon ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Gift className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                      <input 
                        type="text" 
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="DISCOUNT CODE (AETHER20)" 
                        className="w-full bg-black/45 border border-white/5 rounded-lg py-2 pl-9 pr-3 text-xs text-white uppercase font-mono tracking-wider"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-neon-purple/50 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="p-2.5 rounded-lg bg-neon-purple/5 border border-neon-purple/20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TicketCheck className="w-4 h-4 text-neon-purple" />
                      <div>
                        <div className="text-xs font-bold text-white font-mono">{appliedCoupon.code}</div>
                        <div className="text-[10px] text-gray-400">{appliedCoupon.description}</div>
                      </div>
                    </div>
                    <button 
                      onClick={removeCoupon}
                      className="text-xs text-red-400 hover:text-red-300 underline uppercase tracking-wide cursor-pointer font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {/* Response outputs for coupons */}
                {couponError && <p className="text-[11px] text-red-400 font-mono mt-1">{couponError}</p>}
                {couponSuccess && <p className="text-[11px] text-emerald-400 font-mono mt-1">{couponSuccess}</p>}

                {/* Receipt summary details */}
                <div className="flex flex-col gap-2.5 pt-2 border-t border-white/5 font-mono text-xs text-gray-400">
                  <div className="flex justify-between">
                    <span>SUM SUB-TOTAL:</span>
                    <span className="text-white">${getCartSubtotal().toFixed(2)}</span>
                  </div>
                  {getCartDiscount() > 0 && (
                    <div className="flex justify-between text-neon-purple">
                      <span>COUPON DEDUCTION:</span>
                      <span>-${getCartDiscount().toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold border-t border-white/5 pt-2.5">
                    <span className="text-neutral-300 font-sans tracking-wide">SECURE TOTAL:</span>
                    <span className="text-glow text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan font-mono text-lg font-black">
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Checkout Trigger bar */}
                <button 
                  onClick={handleGoToCheckout}
                  className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-widest text-center shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:shadow-[0_0_40px_rgba(168,85,247,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer glowing-button-purple"
                >
                  <span>Proceed to Terminal Vault</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
