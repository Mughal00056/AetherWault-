/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GridBackground from './components/GridBackground';
import CartDrawer from './components/CartDrawer';
import SplashScreen from './components/SplashScreen';

// Ingress pages view routes
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import ProductDetails from './pages/ProductDetails';
import Collections from './pages/Collections';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';

function AppContent() {
  const { activeView, setView } = useApp();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Split SplashScreen from default layouts
  if (activeView === 'splash') {
    return <SplashScreen onComplete={() => setView('home')} />;
  }

  const renderActivePage = () => {
    switch (activeView) {
      case 'home':
        return <Home />;
      case 'marketplace':
        return <Marketplace />;
      case 'product-details':
        return <ProductDetails />;
      case 'collections':
        return <Collections />;
      case 'checkout':
        return <Checkout />;
      case 'login':
      case 'register':
        return <Auth />;
      case 'dashboard':
        return <Dashboard />;
      case 'contact':
        return <Contact />;
      case 'faq':
        return <FAQ />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="relative min-h-screen bg-obsidian flex flex-col justify-between selection:bg-neon-purple/20 selection:text-white">
      
      {/* Dynamic Background */}
      <GridBackground />

      {/* Header Sticky Navigation */}
      <Navbar onToggleCart={() => setIsCartOpen(true)} />

      {/* Main Viewport display context */}
      <main className="flex-1 relative z-10">
        {renderActivePage()}
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Slide Out Shopping Cart Drawer panel */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
