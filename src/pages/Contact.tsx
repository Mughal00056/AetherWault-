/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ShieldCheck, Terminal } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Integration Error');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSuccess(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSuccess(false), 5000);
  };

  const supportBoxes = [
    {
      title: 'Vanguard Ingress Desk',
      desc: 'Connect with technical developers directly inside Obsidian Core regarding custom rigging character extensions.',
      contact: 'support@aethervault.xyz',
      icon: <Mail className="w-5 h-5 text-neon-purple text-glow" />
    },
    {
      title: 'Crypto Legal desk',
      desc: 'Verify commercial redistributions copyrights, custom studio seat licenses, and copyright assertions.',
      contact: 'licensing@aethervault.xyz',
      icon: <ShieldCheck className="w-5 h-5 text-neon-cyan text-glow" />
    }
  ];

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto z-10 flex flex-col items-center">
      
      {/* Title segment */}
      <div className="mb-12 text-center max-w-md mx-auto">
        <span className="text-[11px] text-neon-cyan font-mono font-bold tracking-[0.25em] uppercase">TRANSMITTER LINK</span>
        <h1 className="font-display font-black text-3xl md:text-5xl text-white uppercase mt-1">Contact Terminal</h1>
        <p className="text-xs text-gray-400 mt-2">Ping support frequencies or file custom integration helpdesk tickets.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-start">
        
        {/* LEFT COLUMN: CONTACT CHANNELS */}
        <div className="lg:col-span-5 flex flex-col gap-6 text-left">
          
          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col gap-4 font-mono">
            <h3 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-white/10 pb-2 mb-1 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-neon-purple" /> ENCRYPTED TRANS-CHANNELS
            </h3>

            <div className="flex flex-col gap-4 text-xs font-mono text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-neon-purple mt-0.5" />
                <div>
                  <span className="font-bold text-white block uppercase mb-0.5">Physical Hangar Space</span>
                  <span>Node-7, Sector Cyber-01, Obsidian Core, Decentralized Web</span>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/5 pt-4">
                <Phone className="w-4.5 h-4.5 text-neon-cyan mt-0.5" />
                <div>
                  <span className="font-bold text-white block uppercase mb-0.5">Secure Voice Line</span>
                  <span>+1 (888) VLT-NODE / Toll-free Crypto Support</span>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/5 pt-4">
                <Mail className="w-4.5 h-4.5 text-neon-blue mt-0.5" />
                <div>
                  <span className="font-bold text-white block uppercase mb-0.5">SSL Primary Email</span>
                  <span>support@aethervault.xyz</span>
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col gap-4">
            {supportBoxes.map((box, i) => (
              <div key={i} className="p-5 rounded-2xl bg-black/40 border border-white/5 flex gap-4 text-left">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5">
                  {box.icon}
                </div>
                <div className="flex flex-col">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide mb-1">{box.title}</h4>
                  <p className="text-[11px] text-gray-400 leading-normal mb-2">{box.desc}</p>
                  <span className="text-[10px] text-neon-cyan font-mono select-all font-bold">{box.contact}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: INTERACTIVE HELPDESK FORM */}
        <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-[#0b0b0f] border border-white/5 shadow-[0_15px_40px_rgba(0,0,0,0.8)] text-left relative overflow-hidden">
          {/* Cover grid lines */}
          <div className="absolute inset-0 animated-grid opacity-[0.05] pointer-events-none" />

          <h3 className="font-display font-black text-sm text-white uppercase tracking-wider border-b border-white/10 pb-2.5 mb-6 flex items-center gap-1.5 relative z-10">
            <HelpCircle className="w-4.5 h-4.5 text-neon-cyan" /> Submit Diagnostic ticket
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 relative z-10 font-mono text-xs">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-gray-500 uppercase">Creator Full Name:</span>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="ApexPioneer"
                  className="w-full bg-black border border-white/5 rounded-lg py-2 pl-3 pr-3 text-xs text-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-gray-500 uppercase">Return Signal Email:</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="pioneer@core.io"
                  className="w-full bg-black border border-white/5 rounded-lg py-2 pl-3 pr-3 text-xs text-white"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-gray-500 uppercase">ERROR CLASSIFICATION:</span>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="bg-black border border-white/5 rounded-lg p-2.5 text-xs text-gray-300"
              >
                <option value="Integration Error">Integration / Import script errors</option>
                <option value="License Checksum">License checksum mismatches</option>
                <option value="Balance Funding">Credits balance transaction failure</option>
                <option value="General Support">General AAA digital elements query</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-gray-500 uppercase">Detail Message description:</span>
              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                placeholder="Declare specific compiler versions, engine version steps, or error codes..."
                className="w-full bg-black border border-white/5 rounded-lg py-2 pl-3 pr-3 text-xs text-white"
              />
            </div>

            {success && (
              <p className="text-[10px] text-emerald-400 font-bold border-l-2 border-emerald-500 pl-2 leading-relaxed uppercase">
                ✓ TRANSMITTER DESK BROADCAST COMPLETED. TECHNICAL DEVELOPERS WILL DIAGNOSE COORDINATES IMMEDIATELY.
              </p>
            )}

            <button 
              type="submit"
              className="py-3 px-6 rounded-xl mt-2 bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-widest text-center shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>TRANSMIT TICKET SIGNAL</span>
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}
