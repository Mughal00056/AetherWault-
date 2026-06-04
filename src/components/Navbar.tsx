/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingCart, 
  User as UserIcon, 
  Heart, 
  Menu, 
  X, 
  ShieldAlert,
  Wallet 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onToggleCart: () => void;
}

export default function Navbar({ onToggleCart }: NavbarProps) {
  const { activeView, setView, user, cart, wishlist } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: string) => {
    setView(view);
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'Marketplace', view: 'marketplace' },
    { label: 'Collections', view: 'collections' },
    { label: 'FAQ', view: 'faq' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-obsidian/75 backdrop-blur-xl border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo on Left */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan p-[1px] shadow-[0_0_15px_rgba(168,85,247,0.4)]">
              <div className="w-full h-full bg-obsidian rounded-[7px] flex items-center justify-center">
                <span className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-base">Æ</span>
              </div>
              <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-neon-purple to-neon-cyan opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />
            </div>
            
            <div className="flex flex-col">
              <span className="font-display tracking-[0.1em] font-extrabold text-xl text-white group-hover:text-neon-purple transition-colors duration-300">
                AETHER<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-blue">VAULT</span>
              </span>
              <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">Elite Asset Depot</span>
            </div>
          </button>

          {/* Links in Center (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.02] border border-white/[0.04] rounded-full px-6 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeView === link.view;
              return (
                <button
                  key={link.view}
                  onClick={() => handleNavClick(link.view)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'text-white bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/30 shadow-[0_0_15px_rgba(168,85,247,0.15)] text-glow' 
                      : 'text-gray-400 hover:text-white border border-transparent'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Icons on Right */}
          <div className="flex items-center gap-2 md:gap-4">
            
            {/* Wishlist Button */}
            <button 
              onClick={() => handleNavClick('dashboard')}
              title="View Wishlist"
              className="relative p-2 rounded-lg bg-white/5 border border-white/5 hover:border-neon-purple/30 hover:bg-neon-purple/5 text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neon-purple text-[9px] font-bold text-white shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                >
                  {wishlist.length}
                </motion.span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button 
              onClick={onToggleCart}
              title="Open Organizer Cart"
              className="relative p-2 rounded-lg bg-white/5 border border-white/5 hover:border-neon-cyan/30 hover:bg-neon-cyan/5 text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              {cart.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neon-cyan text-[9px] font-bold text-obsidian shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                >
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </motion.span>
              )}
            </button>

            {/* User Dashboard Account Button */}
            {user ? (
              <div className="hidden lg:flex items-center gap-3 border-l border-white/10 pl-4">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-semibold text-white tracking-wide">{user.username}</span>
                  <div className="flex items-center gap-1 text-[10px] text-neon-cyan font-mono" title="Aether Wallet Balance">
                    <Wallet className="w-2.5 h-2.5" />
                    <span>${user.balance.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className="relative group focus:outline-none cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-neon-purple/50 bg-white/5 p-[1px] group-hover:border-neon-cyan transition-colors">
                    <img 
                      src={user.avatar} 
                      alt="Avatar" 
                      className="w-full h-full object-cover rounded-full" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </button>
              </div>
            ) : (
              <button 
                onClick={() => handleNavClick('login')}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white font-medium text-xs tracking-wider uppercase hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* User Dashboard Account Icon (Mobile) */}
            {user && (
              <button
                onClick={() => handleNavClick('dashboard')}
                className="flex lg:hidden w-8 h-8 rounded-full overflow-hidden border border-neon-purple p-[1px]"
              >
                <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-all md:hidden cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Responsive Navigation Drawers */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[65px] z-30 bg-obsidian/95 backdrop-blur-2xl border-b border-white/15 px-6 py-8 flex flex-col gap-6 md:hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">METROPOLIS MAP</span>
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => {
                  const isActive = activeView === link.view;
                  return (
                    <button
                      key={link.view}
                      onClick={() => handleNavClick(link.view)}
                      className={`px-4 py-3 rounded-lg text-left text-sm font-semibold transition-all duration-300 ${
                        isActive 
                          ? 'bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 border border-neon-purple/30 text-white' 
                          : 'bg-white/5 border border-white/5 text-gray-400'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {user ? (
              <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
                <div className="flex items-center gap-4 bg-white/5 p-3 rounded-lg border border-white/5">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-neon-cyan p-[1px]">
                    <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{user.username}</h4>
                    <p className="text-[11px] text-gray-400 font-mono inline-flex items-center gap-1 pt-0.5">
                      <Wallet className="w-2.5 h-2.5 text-neon-cyan" />
                      <span>Balance: ${user.balance.toFixed(2)}</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-wider text-center"
                >
                  Enter User Dashboard
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 border-t border-white/5 pt-4">
                <button
                  onClick={() => handleNavClick('login')}
                  className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-wider text-center"
                >
                  Enter Marketplace Account
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
