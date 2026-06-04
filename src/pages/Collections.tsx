/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { COLLECTIONS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Sparkles, Layers, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Collections() {
  const { productsList, selectedCollectionId, setView } = useApp();
  const [activeCollId, setActiveCollId] = useState<string>(COLLECTIONS[0].id);

  // Sync click-through from dashboard or home routes
  useEffect(() => {
    if (selectedCollectionId) {
      setActiveCollId(selectedCollectionId);
    }
  }, [selectedCollectionId]);

  const activeCollection = COLLECTIONS.find(c => c.id === activeCollId) || COLLECTIONS[0];

  // Resolve matching product asset listings
  const matchingProducts = productsList.filter(p => activeCollection.productIds.includes(p.id));

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto z-10 flex flex-col">
      
      {/* Visual Header */}
      <div className="mb-12 text-center sm:text-left">
        <span className="text-[11px] text-neon-pink font-mono font-bold tracking-[0.25em] uppercase">CURATED BUNDLES</span>
        <h1 className="font-display font-black text-3xl md:text-5xl text-white uppercase mt-1">
          Curated Collections
        </h1>
        <p className="text-xs text-gray-400 mt-1.5">Acquire pre-configured asset suites at a discounted package factor.</p>
      </div>

      {/* Grid Collections Buttons index Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {COLLECTIONS.map((c) => {
          const isSelected = activeCollId === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setActiveCollId(c.id)}
              className={`text-left p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected 
                  ? 'border-neon-purple bg-neon-purple/10 text-white shadow-[0_10px_25px_-5px_rgba(168,85,247,0.25)]' 
                  : 'border-white/5 bg-white/[0.01] text-gray-400 hover:border-white/15 hover:bg-white/[0.03]'
              }`}
            >
              <div>
                <span className="text-[9px] font-mono font-bold py-0.5 px-2 bg-black/40 border border-white/10 rounded-full text-neon-cyan uppercase">
                  {c.tag}
                </span>
                <h3 className="font-display font-black text-base uppercase tracking-wide mt-3 mb-1 group-hover:text-white">
                  {c.title}
                </h3>
                <p className="text-[11px] leading-relaxed line-clamp-2 text-gray-400">
                  {c.description}
                </p>
              </div>
              
              <div className="flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider font-bold mt-4 text-neon-cyan">
                <span>INSPECT SUITE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanded Collection detail showcases */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeCollection.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl overflow-hidden relative border border-white/5 bg-void-dark min-h-[300px] flex items-center p-8 md:p-12 mb-12 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
        >
          {/* Cover image background */}
          <div className="absolute inset-0 z-0">
            <img src={activeCollection.image} alt={activeCollection.title} className="w-full h-full object-cover opacity-20 blur-[2px]" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/95 to-transparent" />
          </div>

          {/* Details */}
          <div className="relative z-10 max-w-2xl flex flex-col items-start gap-4 text-left">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neon-purple bg-neon-purple/5 border border-neon-purple/20 px-3 py-1 rounded-full flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Curated Package Active
            </span>
            <h2 className="font-display font-black text-2xl md:text-4xl text-white uppercase tracking-tight">
              {activeCollection.title}
            </h2>
            <p className="text-xs md:text-sm text-gray-300 leading-relaxed max-w-xl">
              {activeCollection.description}
            </p>
            <div className="flex gap-4 font-mono text-[11px] text-gray-400 bg-black/45 py-2 px-4 rounded-xl border border-white/5 mt-2">
              <span className="flex items-center gap-1"><Box className="w-3.5 h-3.5 text-neon-cyan" /> Includes: {activeCollection.productIds.length} Premium assets</span>
              <span className="border-l border-white/10 pl-4 text-neon-purple font-bold">SAVING FACTOR: 15% DISCOUNT INTEGRATED</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Grid of matching Products inside the active suite collection */}
      <div>
        <div className="flex items-center gap-2 mb-8">
          <Layers className="w-4.5 h-4.5 text-neon-cyan text-glow" />
          <h2 className="font-display font-black text-sm text-white uppercase tracking-wider">COMPONENTS INSIDE SUITE ({matchingProducts.length})</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {matchingProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

    </div>
  );
}
