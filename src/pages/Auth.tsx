/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Lock, User, Sparkles, ArrowRight, CornerDownLeft, KeySquare } from 'lucide-react';

export default function Auth() {
  const { loginUser, registerUser, setView } = useApp();
  
  // Tab states: 'login' | 'register' | 'forgot'
  const [tab, setTab] = useState<'login' | 'register' | 'forgot'>('login');

  // Input states
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (tab === 'forgot') {
      if (!email) return;
      setSuccessMsg('✓ DECRYPTION SIGNAL TRANSMITTED. CHECK SPAM INBOX FREQUENCY FOR RESET TOKEN PIN.');
      setEmail('');
      return;
    }

    if (tab === 'login') {
      if (!email || !password) return;
      
      // Simple validation checks for mock simulation
      if (password.length < 4) {
        setErrorMsg('SECURE CHECKSUM FAIL: Password credentials must be 4 characters minimum.');
        return;
      }
      
      const res = loginUser(email);
      if (res) {
        setView('dashboard');
      } else {
        setErrorMsg('COSMIC NODE DISCONNECT: Account email checks mismatched.');
      }
    }

    if (tab === 'register') {
      if (!username || !email || !password) return;

      if (username.length < 3) {
        setErrorMsg('REGISTRATION REJECTED: Creator Username must be 3 characters minimum.');
        return;
      }
      if (password.length < 4) {
        setErrorMsg('REGISTRATION REJECTED: Password credentials must be 4 characters minimum.');
        return;
      }

      const res = registerUser(username, email);
      if (res) {
        setView('dashboard');
      } else {
        setErrorMsg('COSMIC SIGNALS BLOCKED: Registration gateway unreachable.');
      }
    }
  };

  return (
    <div className="relative min-h-screen pt-40 pb-24 flex items-center justify-center px-4 md:px-8 z-10 font-mono text-xs text-gray-400">
      
      {/* Background neon bubbles decorative coordinates overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main glass card container box */}
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0b0b0f] p-6 md:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.85)] relative overflow-hidden flex flex-col">
        
        {/* Animated backdrop grid lines */}
        <div className="absolute inset-0 animated-grid opacity-[0.1] pointer-events-none" />

        {/* Brand visual tags indicators */}
        <div className="flex flex-col items-center mb-8 relative z-10 text-center">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-neon-purple to-neon-cyan p-[1px] mb-4 shadow-[0_0_20px_rgba(168,85,247,0.3)] flex items-center justify-center">
            <div className="w-full h-full bg-obsidian rounded-[9px] flex items-center justify-center">
              <span className="font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-base">Æ</span>
            </div>
          </div>
          
          <h2 className="font-display font-black text-lg text-white uppercase tracking-wider mb-1">
            {tab === 'login' ? 'DEC SYSTEM INGRESS' : tab === 'register' ? 'REGISTER CREATOR NODE' : 'REFRESH COSMIC KEYS'}
          </h2>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-none">
            {tab === 'login' ? 'ENTER AETHERVAULT SECURE DATA' : tab === 'register' ? 'JOIN EXCLUSIVE MARKETPLACE' : 'PING PASSPHRASE FREQUENCIES'}
          </p>
        </div>

        {/* Action Form */}
        <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4 relative z-10 text-left">
          
          {/* USERNAME (Only displayed in sign-up mode) */}
          {tab === 'register' && (
            <div className="flex flex-col gap-1.5">
              <span className="text-gray-500 uppercase">Creator Username:</span>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="ApexPioneer"
                  className="w-full bg-black/45 border border-white/5 rounded-lg py-2.5 pl-9 pr-3 text-xs text-white"
                />
              </div>
            </div>
          )}

          {/* SECURE EMAIL */}
          <div className="flex flex-col gap-1.5">
            <span className="text-gray-500 uppercase">INGRESS SECRET EMAIL:</span>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="pioneer@core.io"
                className="w-full bg-black/45 border border-white/5 rounded-lg py-2.5 pl-9 pr-3 text-xs text-white"
              />
            </div>
          </div>

          {/* PASSWORD CODES */}
          {tab !== 'forgot' && (
            <div className="flex flex-col gap-1.5">
              <span className="text-gray-500 uppercase">PASSPHRASE CODE:</span>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-black/45 border border-white/5 rounded-lg py-2.5 pl-9 pr-3 text-xs text-white"
                />
              </div>
            </div>
          )}

          {/* Response output logs reports */}
          {errorMsg && <p className="text-[10px] text-red-400 font-bold border-l-2 border-red-500 pl-2 leading-relaxed uppercase">{errorMsg}</p>}
          {successMsg && <p className="text-[10px] text-emerald-400 font-bold border-l-2 border-emerald-500 pl-2 leading-relaxed uppercase">{successMsg}</p>}

          {/* Link Forgot passphrase */}
          {tab === 'login' && (
            <button 
              type="button" 
              onClick={() => { setTab('forgot'); setErrorMsg(''); setSuccessMsg(''); }}
              className="text-right text-[10px] text-gray-500 hover:text-neon-cyan underline cursor-pointer self-end py-1 uppercase"
            >
              Reset decrypt keys?
            </button>
          )}

          {/* SUBMIT BUTTON */}
          <button 
            type="submit"
            className="w-full py-3.5 px-4 rounded-xl mt-2 bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-widest text-center shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] transition"
          >
            <span>{tab === 'login' ? 'DECRYPT & ENTER' : tab === 'register' ? 'COMMENCE ACCESS' : 'DECRYPT SYSTEM FREQ'}</span>
          </button>

        </form>

        {/* Toggles triggers */}
        <div className="mt-8 border-t border-white/5 pt-6 flex flex-col gap-2.5 text-center relative z-10 uppercase tracking-wider text-[10px]">
          
          {tab === 'login' && (
            <p className="text-gray-500">
              New node in AetherVault?{' '}
              <button 
                onClick={() => { setTab('register'); setErrorMsg(''); setSuccessMsg(''); }}
                className="text-neon-cyan hover:text-white underline font-bold cursor-pointer"
              >
                Register profile
              </button>
            </p>
          )}

          {tab === 'register' && (
            <p className="text-gray-500">
              Already registered node?{' '}
              <button 
                onClick={() => { setTab('login'); setErrorMsg(''); setSuccessMsg(''); }}
                className="text-neon-cyan hover:text-white underline font-bold cursor-pointer"
              >
                Log In
              </button>
            </p>
          )}

          {tab === 'forgot' && (
            <button 
              onClick={() => { setTab('login'); setErrorMsg(''); setSuccessMsg(''); }}
              className="text-neon-purple hover:text-white underline font-bold inline-flex items-center gap-1 mx-auto cursor-pointer"
            >
              <CornerDownLeft className="w-3.5 h-3.5" /> Return to Login
            </button>
          )}

        </div>

      </div>

    </div>
  );
}
