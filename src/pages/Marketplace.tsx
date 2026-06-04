/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Search, Filter, SlidersHorizontal, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Marketplace() {
  const { productsList, filters, updateFilters, resetFilters } = useApp();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  // Synchronize category click-through events from Bento card routes
  useEffect(() => {
    const handleSetCategory = (e: Event) => {
      const catId = (e as CustomEvent).detail;
      updateFilters({ category: catId });
    };
    window.addEventListener('set-category-filter', handleSetCategory);
    return () => window.removeEventListener('set-category-filter', handleSetCategory);
  }, [updateFilters]);

  // Aggregate all unique tags from items to present in filter catalog tags
  const allTags = (Array.from(
    new Set(productsList.flatMap(p => p.tags))
  ) as string[]).slice(0, 12);

  // Filter & sorting algorithms
  const filteredProducts = productsList.filter(product => {
    // 1. Search Query
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(q);
      const matchTagline = product.tagline.toLowerCase().includes(q);
      const matchTags = product.tags.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchTagline && !matchTags) return false;
    }
    // 2. Category checks
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    // 3. Platform compat check
    if (filters.platform !== 'all') {
      if (filters.platform === 'unreal' && product.platform !== 'Unreal Engine') return false;
      if (filters.platform === 'unity' && product.platform !== 'Unity') return false;
      if (filters.platform === 'blender' && product.platform !== 'Blender') return false;
    }
    // 4. Tags subset
    if (filters.tags.length > 0) {
      const hasSomeTag = filters.tags.every(t => product.tags.includes(t));
      if (!hasSomeTag) return false;
    }
    return true;
  }).sort((a, b) => {
    switch (filters.sort) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
      case 'popular':
      default:
        return b.downloadsCount - a.downloadsCount;
    }
  });

  const toggleTagFilter = (tag: string) => {
    const nextTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    updateFilters({ tags: nextTags });
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 3);
  };

  const activeProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto z-10 flex flex-col">
      
      {/* Title block */}
      <div className="mb-10 text-center sm:text-left">
        <span className="text-[11px] text-neon-cyan font-mono font-bold tracking-[0.25em] uppercase">VANGUARD INGRESS</span>
        <h1 className="font-display font-black text-3xl md:text-5xl text-white uppercase mt-1">
          Cybernetic Marketplace
        </h1>
        <p className="text-xs text-gray-400 mt-1.5">Acquire optimized modular assets built for high fidelity simulation environments.</p>
      </div>

      {/* Interactive horizontal top bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white/[0.02] border border-white/5 rounded-2xl p-4 backdrop-blur-md items-center">
        
        {/* Realtime Search Input filter */}
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
          <input 
            type="text"
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            placeholder="Search city vectors, blueprints or volumetric shaders..."
            className="w-full bg-black/40 border border-white/5 rounded-xl py-2.5 pl-11 pr-4 text-xs font-medium text-white tracking-wide placeholder:text-gray-600"
          />
          {filters.search && (
            <button 
              onClick={() => updateFilters({ search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Action Toggle buttons */}
        <div className="flex gap-2.5 w-full md:w-auto justify-between md:justify-end items-center">
          
          {/* Mobile Filter toggle */}
          <button 
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex md:hidden items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 font-bold uppercase transition-all cursor-pointer"
          >
            <Filter className="w-4 h-4 text-neon-purple" />
            <span>Filters</span>
          </button>

          {/* Quick Clear Filter actions */}
          <button 
            onClick={resetFilters}
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-gray-500 text-xs text-gray-400 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
            title="Reset Filters"
          >
            <RefreshCw className="w-3.5 h-3.5 text-neon-cyan" />
            <span className="hidden sm:inline font-bold uppercase tracking-wider">Default</span>
          </button>

          {/* Sorter Selector drop */}
          <div className="flex items-center gap-2 bg-black/30 border border-white/5 rounded-xl px-3 py-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-neon-pink" />
            <select
              value={filters.sort}
              onChange={(e) => updateFilters({ sort: e.target.value as any })}
              className="bg-transparent text-xs text-gray-300 font-mono border-none cursor-pointer pr-1"
            >
              <option value="popular">Popularity Index</option>
              <option value="newest">Release Cycle</option>
              <option value="rating">User Ratings</option>
              <option value="price-low">Price: Low - High</option>
              <option value="price-high">Price: High - Low</option>
            </select>
          </div>

        </div>

      </div>

      {/* Double Column content framework */}
      <div className="flex-1 flex flex-col md:flex-row gap-8 items-start">
        
        {/* SIDEBAR FILTER (Desktop display only) */}
        <aside className="w-68 flex-shrink-0 hidden md:flex flex-col gap-8 bg-white/[0.01] border border-white/5 p-6 rounded-2xl backdrop-blur-md">
          
          {/* Categories select list */}
          <div className="flex flex-col gap-3">
            <h3 className="font-display font-black text-xs uppercase tracking-wider text-white border-b border-white/10 pb-2">CATEGORIES</h3>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => updateFilters({ category: 'all' })}
                className={`text-left text-xs font-semibold py-1 px-1.5 rounded-md transition-colors cursor-pointer ${
                  filters.category === 'all' ? 'text-neon-cyan bg-neon-cyan/5 font-bold' : 'text-gray-400 hover:text-white'
                }`}
              >
                All Digital Elements
              </button>
              {CATEGORIES.map(c => (
                <button
                  key={c.id}
                  onClick={() => updateFilters({ category: c.id })}
                  className={`text-left text-xs font-semibold py-1 px-1.5 rounded-md transition-colors cursor-pointer ${
                    filters.category === c.id ? 'text-neon-cyan bg-neon-cyan/5 font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Compatibility Platform Selector */}
          <div className="flex flex-col gap-3">
            <h3 className="font-display font-black text-xs uppercase tracking-wider text-white border-b border-white/10 pb-2">COMPATIBILITY</h3>
            <div className="flex flex-col gap-2">
              {[
                { id: 'all', label: 'All Engines' },
                { id: 'unreal', label: 'Unreal Engine 5+' },
                { id: 'unity', label: 'Unity 6+' },
                { id: 'blender', label: 'Blender 4.0+' }
              ].map(opt => (
                <label 
                  key={opt.id}
                  className="flex items-center gap-2.5 cursor-pointer text-xs text-gray-400 hover:text-white transition-colors"
                >
                  <input 
                    type="radio" 
                    name="platform-desc"
                    checked={filters.platform === opt.id}
                    onChange={() => updateFilters({ platform: opt.id })}
                    className="accent-neon-purple rounded-full w-3.5 h-3.5 bg-black border-white/10"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Quick Tags Filter */}
          <div className="flex flex-col gap-3">
            <h3 className="font-display font-black text-xs uppercase tracking-wider text-white border-b border-white/10 pb-2">POPULAR TAGS</h3>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map(tag => {
                const isSelected = filters.tags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTagFilter(tag)}
                    className={`text-[10px] font-mono tracking-wide py-1 px-2 rounded-md border transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-neon-purple bg-neon-purple/10 text-white shadow-[0_0_8px_rgba(168,85,247,0.3)]' 
                        : 'border-white/5 bg-white/5 text-gray-400 hover:border-gray-600 hover:text-white'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>

        </aside>

        {/* MOBILE SLIDE-IN FILTERS */}
        <AnimatePresence>
          {showMobileFilters && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowMobileFilters(false)}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden cursor-pointer"
              />
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                className="fixed top-0 left-0 bottom-0 w-3/4 max-w-sm bg-obsidian border-r border-white/15 p-6 z-50 overflow-y-auto md:hidden"
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <h3 className="font-display font-bold text-white text-base">Filter Vault</h3>
                  <button onClick={() => setShowMobileFilters(false)} className="p-1 text-gray-400 hover:text-white cursor-pointer"><X className="w-4 h-4" /></button>
                </div>

                <div className="flex flex-col gap-6">
                  {/* Category Mobile dropdowns */}
                  <div className="flex flex-col gap-2 text-left">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">CATEGORIES</span>
                    <select
                      value={filters.category}
                      onChange={(e) => updateFilters({ category: e.target.value })}
                      className="bg-black border border-white/10 rounded-lg p-2 text-xs text-white"
                    >
                      <option value="all">All Digital Elements</option>
                      {CATEGORIES.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Platform mobile dropdown */}
                  <div className="flex flex-col gap-2 text-left">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">PLATFORMS</span>
                    <select
                      value={filters.platform}
                      onChange={(e) => updateFilters({ platform: e.target.value })}
                      className="bg-black border border-white/10 rounded-lg p-2 text-xs text-white"
                    >
                      <option value="all">All Engines</option>
                      <option value="unreal">Unreal Engine 5+</option>
                      <option value="unity">Unity 6+</option>
                      <option value="blender">Blender 4.0+</option>
                    </select>
                  </div>

                  {/* Tags cluster */}
                  <div className="flex flex-col gap-2 text-left">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">TAGS CLUSTER</span>
                    <div className="flex flex-wrap gap-1.5">
                      {allTags.map(tag => {
                        const isSelected = filters.tags.includes(tag);
                        return (
                          <button
                            key={tag}
                            onClick={() => toggleTagFilter(tag)}
                            className={`text-[9px] font-mono py-1 px-2 rounded border ${
                              isSelected ? 'border-neon-purple bg-neon-purple/10 text-white' : 'border-white/5 text-gray-400'
                            }`}
                          >
                            #{tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="w-full mt-4 py-2.5 rounded-lg bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-wider text-center"
                  >
                    Apply Filter parameters
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* MAIN PRODUCT CARDS LISTING GRID */}
        <div className="flex-1 flex flex-col w-full">
          
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white/[0.01] border border-white/5 rounded-2xl p-8">
              <span className="inline-block text-gray-600 mb-4 animate-spin font-mono select-none">Ø</span>
              <h3 className="font-display font-bold text-gray-300 text-base">No Matching Cybernetic Assets</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1 leading-relaxed">No elements exist under this specific criteria sequence. Reset settings to default listing view.</p>
              <button 
                onClick={resetFilters}
                className="mt-6 px-4 py-2 rounded-lg bg-neon-purple/10 border border-neon-purple/35 text-white text-xs font-bold uppercase tracking-widest hover:bg-neon-purple/20 transition-all cursor-pointer"
              >
                View Catalog Default
              </button>
            </div>
          ) : (
            <>
              {/* Product cards grid list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {activeProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {/* Incremental Pagination Trigger block */}
              {filteredProducts.length > visibleCount && (
                <div className="mt-12 flex justify-center">
                  <button
                    onClick={handleLoadMore}
                    className="px-6 py-2.5 rounded-xl border border-white/5 hover:border-neon-cyan/50 bg-white/[0.02] hover:bg-neon-cyan/5 text-xs text-white font-bold uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-neon-cyan" />
                    <span>LOAD MORE DIGITAL ASSETS</span>
                  </button>
                </div>
              )}
            </>
          )}

        </div>

      </div>

    </div>
  );
}
