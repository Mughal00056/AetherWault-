/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, COLLECTIONS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { 
  ArrowRight, 
  Sparkles, 
  Lock, 
  Cpu, 
  Layers, 
  Zap, 
  Users, 
  Award, 
  Download,
  Terminal,
  Compass
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const { productsList, setView } = useApp();

  // Get featured products
  const featuredProducts = productsList.filter(p => p.isFeatured).slice(0, 3);

  const getCategoryIconSymbol = (icon: string) => {
    switch (icon) {
      case 'Layers': return <Layers className="w-6 h-6 text-neon-purple text-glow" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-neon-cyan text-glow" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-neon-blue text-glow" />;
      case 'Zap': return <Zap className="w-6 h-6 text-neon-pink text-glow" />;
      default: return <Sparkles className="w-6 h-6 text-neon-purple" />;
    }
  };

  const handleBrowseCategory = (catId: string) => {
    setView('marketplace');
    // Let's filter on category immediately in the global context
    const event = new CustomEvent('set-category-filter', { detail: catId });
    window.dispatchEvent(event);
  };

  const stats = [
    { value: '180K+', label: 'Elite Creators Node', icon: <Users className="w-4 h-4 text-neon-purple" /> },
    { value: '42K+', label: 'Digital Assets Secured', icon: <Layers className="w-4 h-4 text-neon-cyan" /> },
    { value: '$2.8M+', label: 'Developer Royalties Paid', icon: <Award className="w-4 h-4 text-neon-blue" /> },
    { value: '4.8s', label: 'Average Delivery Time', icon: <Download className="w-4 h-4 text-neon-pink" /> }
  ];

  return (
    <div className="relative pb-20 w-full overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center items-center px-4 md:px-8 max-w-7xl mx-auto">
        
        {/* Soft centered circular background eclipse */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-neon-purple/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="text-center max-w-4xl relative z-10 flex flex-col items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/5 shadow-[0_0_15px_rgba(168,85,247,0.1)] mb-6 text-xs text-gray-300 font-mono"
          >
            <Terminal className="w-3.5 h-3.5 text-neon-purple animate-pulse" />
            <span>VAULT ENGINE BOOTED: ENCRYPTING ASSETS TRADING SYSTEM</span>
          </motion.div>

          {/* Glowing gradient high-end marketing title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-display font-black text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] text-white mb-6 uppercase"
          >
            THE LUXURY DEPOT FOR <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-blue text-glow">
              AAA CREATORS
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-sm md:text-base lg:text-lg max-w-2xl leading-relaxed mb-10"
          >
            Instantly download award-winning 3D templates, volumetric procedural shading networks, performance-tuned game blueprints, and immersive visual effects.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center"
          >
            <button 
              onClick={() => setView('marketplace')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer glowing-button-purple"
            >
              <span>ACCESS THE VAULT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setView('collections')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-neon-cyan/50 text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-neon-cyan" />
              <span>EXPLORE BUNDLES</span>
            </button>
          </motion.div>

        </div>

        {/* Dynamic Static Counters Row */}
        <div className="w-full mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-5 rounded-2xl glass-panel border border-white/5 text-center flex flex-col items-center group hover:border-white/10 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center mb-3 border border-white/5 group-hover:bg-white/10 transition-colors">
                {stat.icon}
              </div>
              <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight mb-1">{stat.value}</h3>
              <p className="text-[10px] text-gray-400 font-medium font-mono uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

      </section>

      {/* 2. FEATURED PRODUCTS GRID */}
      <section className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 border-t border-white/5">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[11px] text-neon-purple font-mono font-bold tracking-[0.25em] uppercase">CURATED CHASSIS</span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight uppercase mt-1">
              EXCLUSIVE PRESETS
            </h2>
          </div>
          <button 
            onClick={() => setView('marketplace')}
            className="flex items-center gap-1.5 text-xs text-neon-cyan hover:text-white font-bold uppercase tracking-wider group transition-colors cursor-pointer"
          >
            <span>ENTER CORE MARKET</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. BENTO BROWSER CATEGORIES */}
      <section className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 border-t border-white/5">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[11px] text-neon-cyan font-mono font-bold tracking-[0.25em] uppercase">ROUTING ENGINE</span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight uppercase mt-1">
            Browse Categories
          </h2>
          <p className="text-xs text-gray-500 mt-2">Filter and acquire specific digital components configured for instant download.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div 
              key={cat.id}
              whileHover={{ scale: 1.015 }}
              onClick={() => handleBrowseCategory(cat.id)}
              className="p-8 rounded-3xl glass-panel border border-white/5 hover:border-white/15 flex flex-col md:flex-row items-start gap-6 cursor-pointer group transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-3 group-hover:bg-white/10 transition-colors">
                {getCategoryIconSymbol(cat.icon)}
              </div>
              <div className="flex-1 flex flex-col">
                <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-neon-cyan transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {cat.description}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono font-medium mt-auto group-hover:text-neon-purple transition-all uppercase tracking-wider">
                  <span>DEPLOY PIPELINE</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. CURATED COLLECTIONS */}
      <section className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 border-t border-white/5">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[11px] text-neon-pink font-mono font-bold tracking-[0.25em] uppercase">ELITE COMPILATIONS</span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight uppercase mt-1">
              FEATURED COLLECTIONS
            </h2>
          </div>
          <button 
            onClick={() => setView('collections')}
            className="flex items-center gap-1.5 text-xs text-neon-cyan hover:text-white font-bold uppercase tracking-wider group transition-colors cursor-pointer"
          >
            <span>VIEW ALL COLLECTIONS</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COLLECTIONS.map((c, i) => (
            <div 
              key={c.id} 
              className="relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/5 cursor-pointer hover:border-white/20 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              onClick={() => setView('collections', { collectionId: c.id })}
            >
              <img src={c.image} alt={c.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-black/40 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="text-[9px] font-bold font-mono tracking-wider py-1 px-2.5 rounded-full bg-black/60 border border-white/10 text-neon-cyan uppercase">
                  {c.tag}
                </span>
              </div>

              <div className="absolute bottom-6 inset-x-6 flex flex-col">
                <h3 className="font-display font-black text-lg text-white mb-1 uppercase tracking-wide group-hover:text-neon-purple transition-all">
                  {c.title}
                </h3>
                <p className="text-[11px] text-gray-300 leading-relaxed line-clamp-2">
                  {c.description}
                </p>
                <span className="text-[10px] text-neon-cyan font-mono font-bold uppercase tracking-widest mt-3 flex items-center gap-1 text-glow opacity-0 group-hover:opacity-100 transition-opacity">
                  DEPLOY VAULT <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BRAND ADVANTAGES / TRUST BAR */}
      <section className="relative py-20 px-4 md:px-8 max-w-7xl mx-auto z-10 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
          
          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center mb-4 mx-auto sm:mx-0">
              <Lock className="w-5 h-5 text-neon-purple" />
            </div>
            <h3 className="font-display font-bold text-white text-base uppercase mb-2">Cryptographic Licensing</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Every acquire transaction yields clear crypt download tokens, verifying your license rights for commercial distributions automatically.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center mb-4 mx-auto sm:mx-0">
              <Sparkles className="w-5 h-5 text-neon-cyan" />
            </div>
            <h3 className="font-display font-bold text-white text-base uppercase mb-2">Photorealistic Quality</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              All listed templates undergo strict manual evaluations, ensuring Nanite PBR mesh compliance and fully optimized system resource metrics.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center mb-4 mx-auto sm:mx-0">
              <Download className="w-5 h-5 text-neon-blue" />
            </div>
            <h3 className="font-display font-bold text-white text-base uppercase mb-2">Infinite Re-download</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Never worry about losing local storage keys. Your bought assets reside secured on our high-speed node server, ready for download anytime.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
