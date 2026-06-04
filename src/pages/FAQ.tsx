/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Terminal, HelpCircle, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: 'What is the main difference between Personal, Commercial, and Studio licenses?',
      answer: "AetherVault divides developer licensing transparently: \n• Personal License: Geared purely for testing, individual learning models, or non-monetized hobby layouts.\n• Commercial License: Covers single monetization products (indie games, online templates, cinematic production) capped under $100K gross revenues.\n• Studio License: Standard corporate clears. Entitiles multi-seat studios, multi-developer nodes, and games with unconstrained revenues."
    },
    {
      id: 2,
      question: 'Are all 3D assets nanite optimized and lumen compatible for Unreal Engine 5?',
      answer: "Absolutely. All assets categorized with Unreal Engine support undergo strict PBR material and mesh checking. Highly detailed environments leverage Lumen lighting buffers seamlessly and ship with Nanite topology activated by default to sustain maximum GTX graphics framerates."
    },
    {
      id: 3,
      question: 'How do I download my purchased items or access decrypt source files?',
      answer: "All cleared orders immediately spawn unique SHA1 cryptographic tokens inside your account dashboard. Proceed the clearance to your 'Downloads Bin' tab inside AetherVault dashboard to reveal files details and trigger immediate browser downloads."
    },
    {
      id: 4,
      question: 'Can I top up my simulation credits balance inside this sandbox depot?',
      answer: "Yes! Since this marketplace is built for preview sandbox evaluation, we added a credit replenishment utility slider. Proceed to Dashboard clearance tab -> settings and click on replenish options (+$50, +$100, +$250) to increase your credits balance instanly and dry-run checkout flows!"
    },
    {
      id: 5,
      question: 'What is the refund protocol if an asset file reports errors?',
      answer: "We support full, automatic credits rollbacks if an asset displays corruption or structural compiler errors in integration tests. File a support ticket detailing your engine log files in the Contact page, and core administrators will resolve channels in under 24 hours."
    }
  ];

  const handleToggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-4xl mx-auto z-10 flex flex-col items-center">
      
      {/* Visual Title Header */}
      <div className="mb-12 text-center max-w-sm mx-auto">
        <span className="text-[11px] text-neon-purple font-mono font-bold tracking-[0.25em] uppercase">DECRYPTION DEPOT</span>
        <h1 className="font-display font-black text-3xl md:text-5xl text-white uppercase mt-1">Frequently Asked</h1>
        <p className="text-xs text-gray-400 mt-2 font-sans">Common topics, engine requirements, and licensing structures answered.</p>
      </div>

      {/* Accordion List wrapper */}
      <div className="w-full flex flex-col gap-4">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div 
              key={faq.id}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isOpen 
                  ? 'border-neon-purple bg-[#0b0b0f] shadow-[0_10px_25px_-5px_rgba(168,85,247,0.15)]' 
                  : 'border-white/5 bg-white/[0.01] hover:border-white/12'
              }`}
            >
              
              {/* Expand trigger button */}
              <button
                onClick={() => handleToggle(faq.id)}
                className="w-full py-5 px-6 flex items-center justify-between text-left cursor-pointer focus:outline-none"
              >
                <div className="flex items-center gap-3 pr-4">
                  <HelpCircle className={`w-4.5 h-4.5 flex-shrink-0 ${isOpen ? 'text-neon-cyan text-glow animate-pulse' : 'text-gray-500'}`} />
                  <span className={`text-xs md:text-sm font-semibold tracking-wide ${isOpen ? 'text-white' : 'text-gray-300'}`}>
                    {faq.question}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-neon-purple flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
                )}
              </button>

              {/* Collapsible panel content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 pt-1 border-t border-white/5 text-xs text-gray-400 leading-relaxed font-sans text-left">
                      <div className="whitespace-pre-line">
                        {faq.answer}
                      </div>

                      {/* Micro footer tags */}
                      <div className="flex items-center gap-1.5 text-[9px] text-gray-600 font-mono tracking-wider uppercase mt-4">
                        <Terminal className="w-3 h-3 text-neon-purple" />
                        <span>VAULT CLEARED • INDEX REF_{faq.id}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          );
        })}
      </div>

      {/* Direct support CTA */}
      <div className="mt-12 text-center p-5 rounded-2xl bg-white/[0.01] border border-white/5 max-w-md w-full flex items-center justify-between gap-4 font-mono text-xs">
        <div className="text-left">
          <h4 className="text-white font-bold uppercase mb-0.5">Still seeking coordinates?</h4>
          <p className="text-gray-500 text-[10px]">Transmit dynamic diagnostic support tickets directly.</p>
        </div>
        <button 
          onClick={() => setOpenId(null)}
          className="py-2 px-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-[10px] font-bold uppercase tracking-wider transition-opacity cursor-pointer flex items-center gap-1"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>CONTACT HELP</span>
        </button>
      </div>

    </div>
  );
}
