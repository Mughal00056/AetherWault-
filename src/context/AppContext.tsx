/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, Order, Coupon, Review } from '../types';
import { CATEGORIES, PRODUCTS } from '../data/products';

interface AppFilters {
  search: string;
  category: string;
  platform: string;
  sort: 'popular' | 'price-low' | 'price-high' | 'rating' | 'newest';
  tags: string[];
}

interface AppContextType {
  activeView: string;
  setView: (view: string, extraParams?: { productId?: string; collectionId?: string }) => void;
  selectedProductId: string | null;
  selectedCollectionId: string | null;
  
  // Products state to support dynamic review additions
  productsList: Product[];
  addReview: (productId: string, rating: number, text: string, username: string) => void;
  
  // Auth state
  user: User | null;
  loginUser: (email: string) => boolean;
  registerUser: (username: string, email: string) => boolean;
  logoutUser: () => void;
  updateUserBalance: (amount: number) => void;
  
  // Cart state
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, license?: 'Personal' | 'Commercial' | 'Studio') => void;
  removeFromCart: (productId: string, license: string) => void;
  updateCartQuantity: (productId: string, quantity: number, license: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartSubtotal: () => number;
  getCartDiscount: () => number;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Checkouts/Orders
  appliedCoupon: Coupon | null;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  ordersList: Order[];
  createOrder: (billingInfo: any, paymentMethod: string) => Order | null;
  
  // Search & Filters
  filters: AppFilters;
  updateFilters: (updates: Partial<AppFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: AppFilters = {
  search: '',
  category: 'all',
  platform: 'all',
  sort: 'popular',
  tags: []
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // SPA Routing
  const [activeView, setActiveViewState] = useState<string>('splash');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);

  // Dynamic products list (so reviews persist during runtime)
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);

  // Auth / Wishlist / Cart State loaded from localStorage
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Filters State
  const [filters, setFilters] = useState<AppFilters>(defaultFilters);

  // Synchronize initial local storage load
  useEffect(() => {
    // 1. Load active user
    const savedUser = localStorage.getItem('aether_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed parsing real simple user state", e);
      }
    } else {
      // Create an automatic premium guest profile to prevent cold login loops
      const defaultProfile: User = {
        email: 'elite_creator@aethervault.xyz',
        username: 'ApexHologram',
        avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=150&auto=format&fit=crop',
        joinedDate: '2026-02-10',
        balance: 450.00,
        wishlist: ['hyperion-city'],
        purchasedProducts: ['pulse-shader-suite'] // already downloaded previously
      };
      setUser(defaultProfile);
      setWishlist(defaultProfile.wishlist);
      localStorage.setItem('aether_user', JSON.stringify(defaultProfile));
    }

    // 2. Load Cart
    const savedCart = localStorage.getItem('aether_cart');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch (e) {}
    }

    // 3. Load Order history
    const savedOrders = localStorage.getItem('aether_orders');
    if (savedOrders) {
      try { setOrdersList(JSON.parse(savedOrders)); } catch (e) {}
    } else {
      // Mock past order
      const initialOrder: Order = {
        id: 'out_prev_01',
        orderNumber: 'AV-2026-8941',
        date: '2026-05-18',
        items: [
          {
            productId: 'pulse-shader-suite',
            productTitle: 'Pulse-X: Volumetric Synthwave Shader Suite',
            productImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
            price: 39.00,
            quantity: 1,
            license: 'Personal'
          }
        ],
        subtotal: 39.00,
        discount: 0,
        total: 39.00,
        paymentMethod: 'Credits Balance',
        status: 'Completed',
        downloadToken: 'dl_tok_pulse_xa8f2b'
      };
      setOrdersList([initialOrder]);
      localStorage.setItem('aether_orders', JSON.stringify([initialOrder]));
    }
  }, []);

  // Save Cart state to localStorage when edited
  useEffect(() => {
    localStorage.setItem('aether_cart', JSON.stringify(cart));
  }, [cart]);

  // Routing navigation helper
  const setView = (view: string, extraParams?: { productId?: string; collectionId?: string }) => {
    setActiveViewState(view);
    if (extraParams?.productId) {
      setSelectedProductId(extraParams.productId);
    }
    if (extraParams?.collectionId) {
      setSelectedCollectionId(extraParams.collectionId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth Operations
  const loginUser = (email: string): boolean => {
    // Basic verification - dynamic simulation profile
    const username = email.split('@')[0] || 'VanguardUser';
    const profile: User = {
      email,
      username: username.charAt(0).toUpperCase() + username.slice(1),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
      joinedDate: '2026-06-04',
      balance: 1000.00, // starting premium test credits
      wishlist: [],
      purchasedProducts: []
    };
    setUser(profile);
    setWishlist([]);
    localStorage.setItem('aether_user', JSON.stringify(profile));
    return true;
  };

  const registerUser = (username: string, email: string): boolean => {
    const profile: User = {
      email,
      username,
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=150&auto=format&fit=crop',
      joinedDate: '2026-06-04',
      balance: 1000.00,
      wishlist: [],
      purchasedProducts: []
    };
    setUser(profile);
    setWishlist([]);
    localStorage.setItem('aether_user', JSON.stringify(profile));
    return true;
  };

  const logoutUser = () => {
    setUser(null);
    setWishlist([]);
    localStorage.removeItem('aether_user');
  };

  const updateUserBalance = (amount: number) => {
    if (!user) return;
    const updated = { ...user, balance: user.balance + amount };
    setUser(updated);
    localStorage.setItem('aether_user', JSON.stringify(updated));
  };

  // Cart Operations
  const addToCart = (product: Product, quantity = 1, license: 'Personal' | 'Commercial' | 'Studio' = 'Personal') => {
    setCart((prev) => {
      // Check if product with the same license tier is already in the cart
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.selectedLicense === license);
      if (existingIndex > -1) {
        const nextCart = [...prev];
        nextCart[existingIndex].quantity += quantity;
        return nextCart;
      }
      return [...prev, { product, quantity, selectedLicense: license }];
    });
  };

  const removeFromCart = (productId: string, license: string) => {
    setCart((prev) => prev.filter(item => !(item.product.id === productId && item.selectedLicense === license)));
  };

  const updateCartQuantity = (productId: string, quantity: number, license: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, license);
      return;
    }
    setCart((prev) => prev.map(item => {
      if (item.product.id === productId && item.selectedLicense === license) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Pricing Calculus block
  const getLicenseMultiplier = (tier: 'Personal' | 'Commercial' | 'Studio'): number => {
    if (tier === 'Commercial') return 2.5;
    if (tier === 'Studio') return 5.0;
    return 1.0;
  };

  const getCartSubtotal = () => {
    return cart.reduce((sum, item) => {
      const unitPrice = item.product.price * getLicenseMultiplier(item.selectedLicense);
      return sum + (unitPrice * item.quantity);
    }, 0);
  };

  const getCartDiscount = () => {
    if (!appliedCoupon) return 0;
    const subtotal = getCartSubtotal();
    return Math.round((subtotal * (appliedCoupon.discountPercent / 100)) * 100) / 100;
  };

  const getCartTotal = () => {
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    return Math.max(0, subtotal - discount);
  };

  // Wishlist Operations
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const isExist = prev.includes(productId);
      const nextWishlist = isExist 
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      
      if (user) {
        const updatedUser = { ...user, wishlist: nextWishlist };
        setUser(updatedUser);
        localStorage.setItem('aether_user', JSON.stringify(updatedUser));
      }
      return nextWishlist;
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Apply Coupon logic
  const applyCouponCode = (code: string) => {
    const codeUpper = code.trim().toUpperCase();
    if (codeUpper === 'AETHER20') {
      const coupon = { code: 'AETHER20', discountPercent: 20, description: '20% off layout asset packages' };
      setAppliedCoupon(coupon);
      return { success: true, message: '20% discount applied successfully!' };
    }
    if (codeUpper === 'VOIDCYBER') {
      const coupon = { code: 'VOIDCYBER', discountPercent: 30, description: '30% exclusive discount code loaded' };
      setAppliedCoupon(coupon);
      return { success: true, message: '30% exclusive discount code matching!' };
    }
    if (codeUpper === 'NEONGAMES') {
      const coupon = { code: 'NEONGAMES', discountPercent: 15, description: '15% game tech discount applied' };
      setAppliedCoupon(coupon);
      return { success: true, message: '15% special game tech coupon enabled!' };
    }
    return { success: false, message: 'Invalid coupon code sequence. Try "AETHER20".' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Submit checkout order
  const createOrder = (billingInfo: any, paymentMethod: string): Order | null => {
    if (cart.length === 0) return null;

    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    const total = getCartTotal();

    // Check account funds if paying directly with Credits
    if (paymentMethod === 'Aether Credits' && user) {
      if (user.balance < total) {
        return null; // insufficient balance trigger
      }
      updateUserBalance(-total);
    }

    const orderNum = `AV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const randomToken = `dl_tok_${Math.random().toString(36).substring(2, 8)}`;

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber: orderNum,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => {
        const factor = getLicenseMultiplier(item.selectedLicense);
        return {
          productId: item.product.id,
          productTitle: item.product.title,
          productImage: item.product.images[0],
          price: item.product.price * factor,
          quantity: item.quantity,
          license: item.selectedLicense
        };
      }),
      subtotal,
      discount,
      total,
      couponCode: appliedCoupon?.code,
      paymentMethod,
      status: 'Completed',
      downloadToken: randomToken
    };

    // Append to local orders history
    const updatedOrders = [newOrder, ...ordersList];
    setOrdersList(updatedOrders);
    localStorage.setItem('aether_orders', JSON.stringify(updatedOrders));

    // Grant purchases ownership inside user profiles
    if (user) {
      const ownedIds = [...user.purchasedProducts, ...cart.map(i => i.product.id)];
      const updatedUser = { ...user, purchasedProducts: Array.from(new Set(ownedIds)) };
      setUser(updatedUser);
      localStorage.setItem('aether_user', JSON.stringify(updatedUser));
    }

    // Clear operational checkout cart state
    clearCart();
    setAppliedCoupon(null);

    return newOrder;
  };

  // Adding Review logic
  const addReview = (productId: string, rating: number, text: string, username: string) => {
    setProductsList(prevProducts => prevProducts.map(p => {
      if (p.id === productId) {
        const newReview: Review = {
          id: `rev_${Date.now()}`,
          user: username || 'Verified Vanguard',
          rating,
          text,
          date: new Date().toISOString().split('T')[0],
          verified: true
        };
        const updatedList = [newReview, ...p.reviewsList];
        
        // Recalculate dynamic rating average
        const totalRating = updatedList.reduce((acc, curr) => acc + curr.rating, 0);
        const nextAvg = Math.round((totalRating / updatedList.length) * 10) / 10;

        return {
          ...p,
          reviewsList: updatedList,
          reviewsCount: updatedList.length,
          rating: nextAvg
        };
      }
      return p;
    }));
  };

  // Search, Sorting & Filter logic
  const updateFilters = (updates: Partial<AppFilters>) => {
    setFilters(prev => ({ ...prev, ...updates }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <AppContext.Provider value={{
      activeView,
      setView,
      selectedProductId,
      selectedCollectionId,
      productsList,
      addReview,
      user,
      loginUser,
      registerUser,
      logoutUser,
      updateUserBalance,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      getCartTotal,
      getCartSubtotal,
      getCartDiscount,
      wishlist,
      toggleWishlist,
      isInWishlist,
      appliedCoupon,
      applyCouponCode,
      removeCoupon,
      ordersList,
      createOrder,
      filters,
      updateFilters,
      resetFilters
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside the AppProvider frame');
  }
  return context;
};
