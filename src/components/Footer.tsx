/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Send, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Twitter, 
  Video, 
  MessageSquare 
} from 'lucide-react';

export default function Footer() {
  const { setView } = useApp();
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setEmail('');
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <footer className="relative bg-obsidian border-t border-white/5 pt-16 pb-8 z-10 overflow-hidden">
      
      {/* Background soft glow gradient layout overlay */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-neon-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neon-cyan/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Brand details Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan p-[1px]">
              <div className="w-full h-full bg-obsidian rounded-[7px] flex items-center justify-center">
                <span className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-sm">Æ</span>
              </div>
            </div>
            <span className="font-display tracking-[0.1em] font-extrabold text-lg text-white">
              AETHER<span className="text-neon-cyan">VAULT</span>
            </span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            The premier decentralized marketplace specialized in ultra high-end AAA digital items, customized shaders, dynamic maps logic, and rigging characters designed for virtual worlds.
          </p>
          <div className="flex gap-2.5 mt-2">
            <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-neon-purple/15 border border-white/5 hover:border-neon-purple/25 text-gray-400 hover:text-white transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-neon-cyan/15 border border-white/5 hover:border-neon-cyan/25 text-gray-400 hover:text-white transition-all">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-neon-blue/15 border border-white/5 hover:border-neon-blue/25 text-gray-400 hover:text-white transition-all">
              <MessageSquare className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-neon-pink/15 border border-white/5 hover:border-neon-pink/25 text-gray-400 hover:text-white transition-all">
              <Video className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Directory Links Column */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-1">CATEGORIES</h4>
          <button onClick={() => setView('marketplace')} className="text-xs text-gray-400 hover:text-white transition-colors text-left cursor-pointer">3D models & Materials</button>
          <button onClick={() => setView('marketplace')} className="text-xs text-gray-400 hover:text-white transition-colors text-left cursor-pointer">Volumetric Shaders</button>
          <button onClick={() => setView('marketplace')} className="text-xs text-gray-400 hover:text-white transition-colors text-left cursor-pointer">Unreal Script Blueprints</button>
          <button onClick={() => setView('marketplace')} className="text-xs text-gray-400 hover:text-white transition-colors text-left cursor-pointer">Particles Niagara VFX</button>
          <button onClick={() => setView('collections')} className="text-xs text-gray-400 hover:text-white transition-colors text-left cursor-pointer">Curated Bundles</button>
        </div>

        {/* Contact/Support Column */}
        <div className="flex flex-col gap-3 text-xs text-gray-400">
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-1">CONTACT CHANNELS</h4>
          <div className="flex items-start gap-2">
            <Mail className="w-4 h-4 text-neon-purple mt-0.5" />
            <div>
              <p className="font-semibold text-gray-300">Vanguard Support desk</p>
              <p className="text-[11px] text-gray-500">support@aethervault.xyz</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Phone className="w-4 h-4 text-neon-cyan mt-0.5" />
            <div>
              <p className="font-semibold text-gray-300">Crypto Ingress Wire</p>
              <p className="text-[11px] text-gray-500">+1 (888) VLT-NODE</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-neon-blue mt-0.5" />
            <div>
              <p className="font-semibold text-gray-300">Cosmic Hanger Space</p>
              <p className="text-[11px] text-gray-500">Node-7, Sector Cyber-01, Obsidian Core</p>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription Column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">CREATOR SPECTRUM</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            Subscribe to our weekly transmitter stream to download monthly modular free assets and check-in catalog codes.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-1 bg-black/40 border border-white/5 rounded-lg p-1.5 focus-within:border-neon-purple/50">
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="crypt.signal@core.io" 
              className="bg-transparent text-xs text-white max-w-[150px] placeholder:text-gray-600 px-2 py-1 focus:ring-0 flex-1 border-none"
            />
            <button 
              type="submit" 
              className="p-2 rounded-md bg-gradient-to-r from-neon-purple to-neon-cyan text-white hover:opacity-90 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          {success && (
            <p className="text-[10px] text-emerald-400 font-mono mt-1">
              ✓ Ingress connected! Checking frequencies...
            </p>
          )}
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[11px] text-gray-500 font-mono">
          &copy; 2026 AETHERVAULT ARCHIVES. ALL RESTRICTED RIGHTS COMPLIED. SECURE TERMINAL ENCRYPTED.
        </p>
        <div className="flex gap-6 text-[11px] text-gray-500 font-mono">
          <a href="#" className="hover:text-neon-purple transition-colors">TERMINAL AGREEMENT</a>
          <a href="#" className="hover:text-neon-cyan transition-colors">DECRYPTION PROTOCOLS</a>
          <a href="#" className="hover:text-neon-blue transition-colors">COSMIC COOKIES</a>
        </div>
      </div>

    </footer>
  );
}
