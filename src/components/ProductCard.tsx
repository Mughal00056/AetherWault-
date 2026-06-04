/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { 
  Star, 
  Download, 
  Eye, 
  ShoppingCart, 
  Layers, 
  Sparkles, 
  Cpu, 
  Zap,
  Heart 
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  key?: string;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { setView, addToCart, toggleWishlist, isInWishlist } = useApp();
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Local state for 3D tilt tracking
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowStyle, setGlowStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left; // mouse x coordinate inside elements
    const y = e.clientY - top; // mouse y coordinate inside elements
    
    // Normalize coordinates to ranges of -10 to 10 degrees tilt rotation
    const calculatedRotX = ((y / height) - 0.5) * -10;
    const calculatedRotY = ((x / width) - 0.5) * 10;
    
    setRotateX(calculatedRotX);
    setRotateY(calculatedRotY);

    // Track reactive glow shadow position
    setGlowStyle({
      background: `radial-gradient(circle 100px at ${x}px ${y}px, rgba(168, 85, 247, 0.15) 0%, transparent 80%)`,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlowStyle({});
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case '3d-models': return <Layers className="w-4.5 h-4.5 text-neon-purple text-glow" />;
      case 'shaders': return <Sparkles className="w-4.5 h-4.5 text-neon-cyan text-glow" />;
      case 'blueprints': return <Cpu className="w-4.5 h-4.5 text-neon-blue text-glow" />;
      case 'vfx': return <Zap className="w-4.5 h-4.5 text-neon-pink text-glow" />;
      default: return <Sparkles className="w-4.5 h-4.5 text-neon-purple text-glow" />;
    }
  };

  const getPlatformStyle = (plat: string) => {
    switch (plat) {
      case 'Unreal Engine': 
        return 'border-neon-purple/20 text-neon-purple bg-neon-purple/5 shadow-[0_0_10px_rgba(168,85,247,0.15)]';
      case 'Unity': 
        return 'border-neon-cyan/20 text-neon-cyan bg-neon-cyan/5 shadow-[0_0_10px_rgba(6,182,212,0.15)]';
      case 'Blender': 
        return 'border-orange-500/20 text-orange-400 bg-orange-500/5 shadow-[0_0_10px_rgba(249,115,22,0.15)]';
      default: 
        return 'border-neon-blue/20 text-neon-blue bg-neon-blue/5';
    }
  };

  const handleInspect = () => {
    setView('product-details', { productId: product.id });
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, 'Personal');
    // We can show a lovely alert or let the cart drawer slide out
  };

  const isFavorited = isInWishlist(product.id);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.15s ease-out, box-shadow 0.3s ease',
      }}
      className="relative flex flex-col rounded-2xl glass-panel border border-white/5 overflow-hidden shine-sweep group scale-100 hover:scale-[1.015] hover:border-white/10 active:scale-[0.99] transition-all duration-300"
    >
      {/* Dynamic interactive glow tracking overlay layer */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100" 
        style={glowStyle} 
      />

      {/* Product Card Image Container */}
      <div className="relative aspect-video overflow-hidden border-b border-white/5 bg-void-dark/80 cursor-pointer" onClick={handleInspect}>
        <img 
          src={product.images[0]} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
        
        {/* Category logo icon (top-left) */}
        <div className="absolute top-3 left-3 flex items-center justify-center p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10">
          {getCategoryIcon(product.category)}
        </div>

        {/* Wishlist Icon Overlay button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 flex items-center justify-center p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-red-500 text-red-500 animate-pulse' : 'text-gray-400'}`} />
        </button>

        {/* Platform compatibility tag (bottom-left) */}
        <span className={`absolute bottom-3 left-3 text-[10px] font-mono font-bold uppercase py-0.5 px-2.5 rounded-full border ${getPlatformStyle(product.platform)}`}>
          {product.platform}
        </span>

        {/* Fast Inspect Button (bottom-right) */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="flex items-center gap-1 text-[10px] bg-neon-purple text-white py-1 px-2.5 rounded-md font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <Eye className="w-3 h-3" /> Inspect Key
          </span>
        </div>
      </div>

      {/* Specifications / Detail Information */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-1.5">
          {/* Star ratings */}
          <div className="flex items-center gap-0.5 text-amber-400">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-bold text-gray-200">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-[10px] text-gray-500">({product.reviewsCount} verified)</span>

          <span className="ml-auto flex items-center gap-1 text-[10px] text-gray-400 font-mono">
            <Download className="w-3.5 h-3.5 text-neon-cyan" />
            <span>{product.downloadsCount}</span>
          </span>
        </div>

        <h3 
          onClick={handleInspect}
          className="font-display font-bold text-white text-base tracking-tight mb-2 group-hover:text-neon-cyan transition-colors cursor-pointer line-clamp-1"
        >
          {product.title}
        </h3>

        <p className="text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed flex-1">
          {product.tagline}
        </p>

        {/* Price & Buying actions */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <div className="flex flex-col">
            <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">PRICE SECURE</span>
            <span className="font-display tracking-tight font-black text-xl text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
              ${product.price ? product.price.toFixed(2) : '35.00'}
            </span>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handleInspect}
              title="Inspect specifications details"
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/5 hover:border-gray-500 text-gray-300 hover:text-white transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button 
              onClick={handleAddToCartClick}
              className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold tracking-wider hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex items-center gap-1.5 cursor-pointer glowing-button-purple"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>ACQUIRE</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
