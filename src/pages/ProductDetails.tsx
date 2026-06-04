/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  ArrowLeft, 
  Download, 
  Check, 
  Calendar, 
  FileCode, 
  ShieldCheck, 
  Share2,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { 
    selectedProductId, 
    productsList, 
    setView, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    addReview,
    user 
  } = useApp();

  // Find targeted product
  const product = productsList.find(p => p.id === selectedProductId) || productsList[0];

  // Slideshow States
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  // License selection tier Personal (Multiplier 1x), Commercial (2.5x), Studio (5x)
  const [selectedLicense, setSelectedLicense] = useState<'Personal' | 'Commercial' | 'Studio'>('Personal');

  // Submit Review Form States
  const [inputRating, setInputRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  if (!product) {
    return (
      <div className="pt-40 text-center text-white">
        <p>Target asset could not be loaded. Please return to terminal home.</p>
        <button onClick={() => setView('home')} className="mt-4 px-4 py-2 rounded bg-neon-purple text-xs font-bold">Return</button>
      </div>
    );
  }

  const getLicenseMultiplier = (tier: 'Personal' | 'Commercial' | 'Studio'): number => {
    if (tier === 'Commercial') return 2.5;
    if (tier === 'Studio') return 5.0;
    return 1.0;
  };

  const calculatedUnitPrice = product.price * getLicenseMultiplier(selectedLicense);

  const isFavorited = isInWishlist(product.id);

  // Submit custom review
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;

    const username = user?.username || 'Verified Creator';
    addReview(product.id, inputRating, reviewText, username);
    setReviewText('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 5000);
  };

  const handleNextImage = () => {
    if (!product.images) return;
    setActiveImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const handlePrevImage = () => {
    if (!product.images) return;
    setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  // Get related products (same category, different id)
  const relatedProducts = productsList
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto z-10 flex flex-col">
      
      {/* Return link */}
      <button 
        onClick={() => setView('marketplace')}
        className="self-start inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-neon-cyan mb-8 uppercase tracking-wider font-semibold cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to core Marketplace</span>
      </button>

      {/* Main double column Split details split content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        
        {/* LEFT COLUMN: SWIPER GALLERY & SPEC DETAILS GALLERY */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Custom swiper slide frame */}
          <div className="relative rounded-2xl overflow-hidden aspect-video bg-void-dark border border-white/5 group shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
            <img 
              src={product.images[activeImageIndex]} 
              alt={product.title} 
              className="w-full h-full object-cover transition-all"
              referrerPolicy="no-referrer"
            />
            
            {/* Arrows */}
            {product.images.length > 1 && (
              <>
                <button 
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black/60 border border-white/10 text-white hover:border-neon-cyan transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black/60 border border-white/10 text-white hover:border-neon-cyan transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Slide Index dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/50 px-3 py-1 rounded-full border border-white/5">
              {product.images.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    i === activeImageIndex ? 'bg-neon-cyan w-4' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

          </div>

          {/* Slider Thumbnails rows */}
          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`relative rounded-xl overflow-hidden aspect-video border cursor-pointer hover:border-neon-purple transition-all ${
                    i === activeImageIndex ? 'border-neon-purple scale-102 ring-1 ring-neon-purple/40 shadow-[0_0_10px_rgba(168,85,247,0.3)]' : 'border-white/5 opacity-60'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}

          {/* Detailed Technical Specs tables specifications */}
          <div className="p-6 rounded-2xl bg-white/[0.01] border border-white/5">
            <h3 className="font-display font-black text-xs uppercase tracking-wider text-white border-b border-white/10 pb-2 mb-4">SPECIFICATIONS INDEX</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              {product.specs?.map((spec) => (
                <div key={spec.label} className="flex justify-between border-b border-white/5 py-2.5 px-1 bg-black/10">
                  <span className="text-gray-500 uppercase">{spec.label}:</span>
                  <span className="text-gray-200 text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PRICING, BUYING ACTIONS & LOG FEATURES */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          
          {/* Main heading */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-mono font-bold tracking-wider py-1 px-3 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-neon-purple uppercase">
                {product.category}
              </span>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">
                PLATFORM: {product.platform}
              </span>
            </div>
            
            <h1 className="font-display font-black text-2xl md:text-3xl lg:text-4xl text-white uppercase tracking-tight mb-2">
              {product.title}
            </h1>
            <p className="text-sm text-neon-cyan tracking-wide font-medium">{product.tagline}</p>
          </div>

          {/* Licensing tier selector segment */}
          <div className="p-5 rounded-2xl bg-[#0b0b0f] border border-white/5 flex flex-col gap-4 shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <span className="text-xs font-mono text-gray-500 uppercase">ACQUISITION TIERS:</span>
              <span className="text-2xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
                ${calculatedUnitPrice.toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { tier: 'Personal', multiplier: '1x Price', desc: 'Indie use & testing' },
                { tier: 'Commercial', multiplier: '2.5x Price', desc: 'Full commercial games' },
                { tier: 'Studio', multiplier: '5x Price', desc: 'Multi-seat studio scale' }
              ].map((opt) => (
                <button
                  key={opt.tier}
                  onClick={() => setSelectedLicense(opt.tier as any)}
                  className={`p-3 rounded-xl border text-left flex flex-col transition-all cursor-pointer ${
                    selectedLicense === opt.tier 
                      ? 'border-neon-purple bg-neon-purple/10 text-white shadow-[0_0_15px_rgba(168,85,247,0.25)]' 
                      : 'border-white/5 bg-black/40 text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <span className="text-xs font-black uppercase tracking-wide">{opt.tier}</span>
                  <span className="text-[9px] font-mono text-neon-cyan mt-1">{opt.multiplier}</span>
                  <span className="text-[8px] text-gray-500 leading-tight mt-1 hidden sm:inline">{opt.desc}</span>
                </button>
              ))}
            </div>

            {/* Support message */}
            <div className="flex gap-2 text-[10px] text-gray-500 items-start bg-black/20 p-2.5 rounded-lg border border-white/5 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Includes standard lifetime updates, physical catalog assets, and support on our Discord server.</span>
            </div>

            {/* Trigger buttons */}
            <div className="flex gap-3 mt-2">
              <button 
                onClick={() => addToCart(product, 1, selectedLicense)}
                className="flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-widest text-center shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all flex items-center justify-center gap-1.5 cursor-pointer glowing-button-purple"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>CONFIRM ORDER</span>
              </button>
              
              <button 
                onClick={() => toggleWishlist(product.id)}
                className="py-3.5 px-4 rounded-xl bg-white/5 border border-white/10 hover:border-red-500 text-gray-300 hover:text-white transition-all cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500 animate-pulse' : 'text-gray-400'}`} />
              </button>
            </div>

          </div>

          {/* Quick core logs metadata dimensions info */}
          <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 grid grid-cols-3 gap-4 text-center font-mono text-xs">
            <div className="flex flex-col items-center">
              <span className="text-gray-500 text-[9px] uppercase tracking-wider mb-1">FILE SIZE</span>
              <span className="text-white font-bold">{product.fileSize || 'N/A'}</span>
            </div>
            <div className="flex flex-col items-center border-x border-white/5">
              <span className="text-gray-500 text-[9px] uppercase tracking-wider mb-1">VERSION</span>
              <span className="text-white font-bold">{product.fileVersion || 'v1.0.0'}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-gray-500 text-[9px] uppercase tracking-wider mb-1">LUMEN COMPLIANT</span>
              <span className="text-emerald-400 font-bold">YES</span>
            </div>
          </div>

        </div>

      </div>

      {/* CORE EXTENDED DESCRIPTION / SUMMARY */}
      <div className="border-t border-white/5 pt-12 pb-16">
        <div className="max-w-3xl">
          <h2 className="font-display font-black text-lg text-white mb-4 uppercase tracking-wide">ARCHITECTURE SUMMARY</h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-8 font-sans">
            {product.longDescription || product.description}
          </p>

          <h3 className="font-display font-black text-xs uppercase tracking-wider text-white mb-4">DEPLOY PRINCIPLES :</h3>
          <ul className="flex flex-col gap-3 font-sans text-xs text-gray-400">
            {product.features?.map((feat, i) => (
              <li key={i} className="flex gap-2.5 items-start">
                <Check className="w-4.5 h-4.5 text-neon-cyan flex-shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* VERIFIED REVIEWS GRID & REVIEW FORM */}
      <section className="border-t border-white/5 pt-12 mb-16">
        <h2 className="font-display font-black text-xl text-white mb-8 uppercase tracking-wide flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-neon-purple text-glow animate-pulse" />
          <span>Vanguard Intel Reviews ({product.reviewsList?.length || 0})</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* USER REVIEWS SUBMIT FORM */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#0b0b0f] border border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h3 className="font-display font-black text-xs uppercase tracking-wider text-white border-b border-white/5 pb-2.5 mb-5 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-neon-cyan" /> Submit Operations Review
            </h3>

            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4 font-mono text-xs">
              
              {/* Star selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-gray-500 uppercase">RATINGS VECTOR:</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setInputRating(starVal)}
                      className="p-1 rounded bg-white/5 border border-white/5 text-gray-400 hover:text-amber-400 transition-colors cursor-pointer"
                    >
                      <Star className={`w-5 h-5 ${starVal <= inputRating ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Area */}
              <div className="flex flex-col gap-1.5">
                <span className="text-gray-500 uppercase">Verifiable Comment:</span>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  required
                  rows={4}
                  placeholder="Share details on optimization, compatibility, or documentation quality..."
                  className="w-full bg-black/40 border border-white/5 rounded-lg py-2.5 px-3 text-xs text-white"
                />
              </div>

              {reviewSuccess && (
                <p className="text-[11px] text-emerald-400">✓ Review compiled and integrated into core averages!</p>
              )}

              <button
                type="submit"
                className="w-full py-2 px-4 rounded-lg bg-white/5 border border-white/10 hover:border-neon-purple/50 text-white text-xs font-bold uppercase transition-all cursor-pointer"
              >
                COMPILE REVIEW
              </button>

            </form>
          </div>

          {/* REVIEWS STREAM */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {(!product.reviewsList || product.reviewsList.length === 0) ? (
              <p className="text-xs text-gray-500 font-mono italic">No telemetry review logs exist for this asset file.</p>
            ) : (
              product.reviewsList.map((rev) => (
                <div 
                  key={rev.id}
                  className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/15 transition-all text-xs"
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="font-bold text-white tracking-wide">{rev.user || 'Vanguard_Hangar'}</span>
                    <span className="text-gray-600 font-mono">|</span>
                    {/* Stars */}
                    <div className="flex gap-0.5 text-amber-400" title={`Rated ${rev.rating}/5`}>
                      {Array.from({ length: rev.rating }).map((_, ind) => (
                        <Star key={ind} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    {rev.verified && (
                      <span className="ml-auto text-[9px] font-bold font-mono tracking-wide px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                        VERIFIED TRANSACTION
                      </span>
                    )}
                  </div>
                  
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">{rev.text}</p>
                  <p className="text-[10px] text-gray-500 font-mono mt-3 uppercase tracking-wider">RECEIVED SECURE: {rev.date}</p>
                </div>
              ))
            )}
          </div>

        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-white/5 pt-12">
          <h2 className="font-display font-black text-lg text-white mb-8 uppercase tracking-wide">
            SIMILAR CYBERNETIC PRESETS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
