/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User as UserIcon, 
  Download, 
  Heart, 
  ShoppingBag, 
  Settings, 
  Wallet, 
  Trash2, 
  Share2, 
  Plus, 
  KeyRound, 
  CheckCircle,
  FileCode,
  LogOut,
  FolderOpen,
  CalendarCheck,
  RefreshCw
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Dashboard() {
  const { 
    user, 
    ordersList, 
    productsList, 
    wishlist, 
    toggleWishlist, 
    addToCart, 
    updateUserBalance, 
    logoutUser,
    setView 
  } = useApp();

  // Active Tab: 'overview' | 'orders' | 'downloads' | 'wishlist' | 'settings'
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'downloads' | 'wishlist' | 'settings'>('overview');

  // Top Up sandbox amount selector
  const [replenishAmount, setReplenishAmount] = useState(100);

  // Success indicator states
  const [settingsSuccess, setSettingsSuccess] = useState('');
  const [topUpSuccess, setTopUpSuccess] = useState('');
  const [downloadingFileId, setDownloadingFileId] = useState<string | null>(null);

  // Settings mock inputs
  const [tempUsername, setTempUsername] = useState(user?.username || 'ApexVanguard');
  const [tempEmail, setTempEmail] = useState(user?.email || 'pioneer@core.io');

  if (!user) {
    return (
      <div className="pt-40 text-center text-white px-4">
        <UserIcon className="w-12 h-12 text-neon-purple mx-auto mb-4 animate-bounce" />
        <h3 className="font-display font-black text-xl mb-2 uppercase">Vanguard Authentication required</h3>
        <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6 leading-relaxed">No active node session exists. Enter core credentials to proceed.</p>
        <button 
          onClick={() => setView('login')} 
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase transition"
        >
          Sign In / Register
        </button>
      </div>
    );
  }

  // Find wishlist products
  const wishlistProducts = productsList.filter(p => wishlist.includes(p.id));

  // Resolve downloads (unique products bought across overall history)
  const ownedProductIds = Array.from(new Set(user.purchasedProducts));
  const ownedProducts = productsList.filter(p => ownedProductIds.includes(p.id));

  const handleTopUp = () => {
    updateUserBalance(replenishAmount);
    setTopUpSuccess(`✓ REPLENISHED SUCCESSFULLY: $${replenishAmount.toFixed(2)} added to active wallet!`);
    setTimeout(() => setTopUpSuccess(''), 4000);
  };

  const handleSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSuccess('✓ PROFILE SYNCHRONIZED SUCCESSFULLY IN SECURED VAULT COGNIZANCE MODULE.');
    setTimeout(() => setSettingsSuccess(''), 4000);
  };

  const handleSimulateDownload = (p: any) => {
    setDownloadingFileId(p.id);
    setTimeout(() => {
      setDownloadingFileId(null);
      alert(`DOWNLOADING DETAILED PRESET: Successfully triggered download of "${p.title}" as archive file (${p.fileSize || '620MB'})!\nSecure hash verification: sha1_dec_${Math.random().toString(36).substring(4, 9)}`);
    }, 1800);
  };

  const handleSignOut = () => {
    logoutUser();
    setView('home');
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto z-10 flex flex-col font-mono text-xs text-gray-400">
      
      {/* Visual Header */}
      <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row justify-between sm:items-end gap-6 pb-6 border-b border-white/5">
        <div>
          <span className="text-[11px] text-neon-purple font-mono font-bold tracking-[0.25em] uppercase">SECURE COCKPIT INTERFACE</span>
          <h1 className="font-display font-black text-3xl md:text-5xl text-white uppercase mt-1">Creator Dashboard</h1>
          <p className="text-xs text-gray-500 mt-1">Review acquisitions, fetch high-poly files, and update sector clearance keys.</p>
        </div>
        
        <button 
          onClick={handleSignOut}
          className="self-start sm:self-auto px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 hover:border-red-500/50 hover:bg-red-500/20 text-red-400 font-bold transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Exit clearance node</span>
        </button>
      </div>

      {/* Main dashboard splits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: NAVIGATION RAIL BAR */}
        <aside className="lg:col-span-3 flex flex-col gap-4">
          
          {/* User mini profile overview block */}
          <div className="p-5 rounded-2xl bg-[#0b0b0f] border border-white/5 flex flex-col items-center text-center relative overflow-hidden">
            {/* Background cyber lines */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-blue" />
            
            <div className="w-16 h-16 rounded-full overflow-hidden border border-neon-purple/50 bg-white/5 p-[1.5px] mb-3">
              <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
            </div>

            <h4 className="text-sm font-bold text-white tracking-wide">{user.username}</h4>
            <span className="text-[9px] text-gray-500 tracking-wider">MEMBER JOINED: {user.joinedDate}</span>

            {/* Wallet balance highlight */}
            <div className="w-full mt-4 bg-black/45 border border-white/5 rounded-xl py-2.5 px-4 flex items-center justify-between text-left">
              <div className="flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-neon-cyan" />
                <span className="text-[10px] text-gray-400">VAULT WALLET:</span>
              </div>
              <span className="text-white font-bold text-sm text-glow">${user.balance.toFixed(2)}</span>
            </div>
          </div>

          {/* Navigation rail blocks lists */}
          <div className="flex flex-col gap-1.5 bg-[#0b0b0f] border border-white/5 p-3 rounded-2xl">
            
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full py-3 px-4 rounded-xl text-left font-semibold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'overview' ? 'text-white bg-white/5 border-l-2 border-neon-purple pl-3.5 font-bold' : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              <UserIcon className="w-4 h-4 text-neon-purple" />
              <span>Diagnostic Feed</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full py-3 px-4 rounded-xl text-left font-semibold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'orders' ? 'text-white bg-white/5 border-l-2 border-neon-cyan pl-3.5 font-bold' : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-neon-cyan" />
              <span>Invoices Ledger ({ordersList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('downloads')}
              className={`w-full py-3 px-4 rounded-xl text-left font-semibold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'downloads' ? 'text-white bg-white/5 border-l-2 border-neon-blue pl-3.5 font-bold' : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              <Download className="w-4 h-4 text-neon-blue" />
              <span>Downloads Bin ({ownedProductIds.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full py-3 px-4 rounded-xl text-left font-semibold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'wishlist' ? 'text-white bg-white/5 border-l-2 border-neon-pink pl-3.5 font-bold' : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              <Heart className="w-4 h-4 text-neon-pink" />
              <span>Saved Wishlist ({wishlist.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full py-3 px-4 rounded-xl text-left font-semibold uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer ${
                activeTab === 'settings' ? 'text-white bg-white/5 border-l-2 border-amber-400 pl-3.5 font-bold' : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              <Settings className="w-4 h-4 text-amber-400" />
              <span>Clearence Settings</span>
            </button>

          </div>

        </aside>

        {/* RIGHT COLUMN: TAB VIEWPORT DETAILS CONTROLLERS */}
        <main className="lg:col-span-9 rounded-2xl bg-white/[0.01] border border-white/5 p-6 backdrop-blur-md text-leftmin-h-[450px]">
          
          {/* 1. OVERVIEW FEED TAB */}
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-6">
              
              <div className="p-4 bg-neon-purple/5 border border-neon-purple/20 rounded-xl">
                <h3 className="text-white text-xs font-black uppercase tracking-wide flex items-center gap-2 mb-1">
                  <span className="h-2 w-2 rounded-full bg-neon-purple animate-ping" />
                  Clearance Node Diagnostics Online
                </h3>
                <p className="leading-relaxed">All encrypted channels report successful decryptions. Current IP linkage reports static security configurations.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                
                {/* Account details summary box */}
                <div className="p-5 bg-black/45 border border-white/5 rounded-xl flex flex-col gap-4">
                  <h4 className="text-xs font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wider">CREATOR SUMMARY</h4>
                  <div className="flex flex-col gap-2 font-mono">
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-gray-500">IGN UNIQUE ID:</span>
                      <span className="text-white font-bold uppercase">{user.username}_CORE7</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-gray-500">INGRESS GATE:</span>
                      <span className="text-white font-bold">{user.email}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-gray-500">VAULT JOINED:</span>
                      <span className="text-white font-bold">{user.joinedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Micro statistic triggers */}
                <div className="p-5 bg-black/45 border border-white/5 rounded-xl flex flex-col gap-4">
                  <h4 className="text-xs font-bold text-white border-b border-white/5 pb-2 uppercase tracking-wider">METRICS COUNTS</h4>
                  <div className="grid grid-cols-2 gap-4 h-full items-center text-center">
                    <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 hover:border-neon-cyan cursor-pointer" onClick={() => setActiveTab('downloads')}>
                      <h4 className="font-display font-black text-white text-xl">{ownedProductIds.length}</h4>
                      <p className="text-[9px] text-gray-500 uppercase mt-0.5">FILES OWNED</p>
                    </div>
                    <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 hover:border-neon-pink cursor-pointer" onClick={() => setActiveTab('wishlist')}>
                      <h4 className="font-display font-black text-white text-xl">{wishlist.length}</h4>
                      <p className="text-[9px] text-gray-500 uppercase mt-0.5">WISHLISTED</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Banner updates */}
              <div className="mt-4 p-5 rounded-xl bg-[#0b0b0f] border border-white/5 text-left flex gap-4">
                <FileCode className="w-10 h-10 text-neon-cyan flex-shrink-0 mt-0.5 animate-pulse" />
                <div className="flex flex-col gap-1">
                  <h4 className="font-display font-bold text-white uppercase text-xs">Vanguard News: Cyber Shading Suite Updates</h4>
                  <p className="text-[11px] leading-relaxed">Pulse-X Volumetric Shaders compiled updates resolving Blender 4.1 vertex shader coordinate errors are complete. Proceed to Downloads Bin to fetch updated files package.</p>
                </div>
              </div>

            </div>
          )}

          {/* 2. ORDERS LEDGER TAB */}
          {activeTab === 'orders' && (
            <div className="flex flex-col gap-5">
              <h3 className="font-display font-black text-sm text-white uppercase tracking-wider mb-2">Transactions History Ledger</h3>
              
              {ordersList.length === 0 ? (
                <p className="text-xs text-gray-500 italic">No checkout telemetry data found on account.</p>
              ) : (
                <div className="flex flex-col gap-4">
                  {ordersList.map((ord) => (
                    <div key={ord.id} className="p-4 rounded-xl bg-black/35 border border-white/5 hover:border-white/10 transition-all font-mono">
                      
                      {/* Referencing invoice codes */}
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-2.5 border-b border-white/5 mb-3.5">
                        <div>
                          <span className="text-gray-500 font-bold uppercase block text-[9px]">INVOICE ID</span>
                          <span className="text-white font-bold">{ord.orderNumber}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 font-bold uppercase block text-[9px]">SOCIETY TIMESTAMP</span>
                          <span className="text-gray-300 font-semibold">{ord.date}</span>
                        </div>
                        <span className="px-3 py-1 font-bold rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] uppercase self-start sm:self-auto">
                          {ord.status}
                        </span>
                      </div>

                      {/* Purchased lines items */}
                      <div className="flex flex-col gap-2.5 mb-3">
                        {ord.items?.map((item: any) => (
                          <div key={item.productId} className="flex justify-between items-center bg-black/20 p-2 rounded border border-white/5">
                            <div className="flex items-center gap-2 min-w-0">
                              <img src={item.productImage} alt={item.productTitle} className="w-7 h-7 object-cover rounded border border-white/10" referrerPolicy="no-referrer" />
                              <div className="truncate">
                                <span className="text-xs text-white block font-sans font-semibold truncate uppercase">{item.productTitle}</span>
                                <span className="text-[8px] text-[10px] text-gray-400 font-bold bg-white/5 px-1 py-0.2 rounded mt-0.5 inline-block">{item.license} x{item.quantity}</span>
                              </div>
                            </div>
                            <span className="text-xs text-gray-200">${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Calculations total */}
                      <div className="flex justify-between items-center text-xs text-gray-400 border-t border-white/5 pt-2 flex-wrap gap-2">
                        <span>Cleared with processor: <span className="text-white">{ord.paymentMethod}</span></span>
                        <span className="text-white font-bold">TOTAL SECURED: <span className="text-neon-cyan">${ord.total.toFixed(2)}</span></span>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 3. OPERATIONS DOWNLOADS BIN */}
          {activeTab === 'downloads' && (
            <div className="flex flex-col gap-5">
              <h3 className="font-display font-black text-sm text-white uppercase tracking-wider mb-2">Encrypted Downloads Registry</h3>
              
              {ownedProducts.length === 0 ? (
                <div className="text-center py-12 p-8 border border-white/5 bg-black/40 rounded-xl flex flex-col items-center">
                  <FolderOpen className="w-8 h-8 text-gray-600 mb-3 animate-pulse" />
                  <p className="text-xs text-gray-500 italic">No asset files clear credentials currently. Acquire tools inside Marketplace to see folders.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {ownedProducts.map((p) => {
                    const randomToken = `dl_tok_${p.id.substring(0, 4)}a89f`;
                    return (
                      <div key={p.id} className="p-4 rounded-xl bg-black/35 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono">
                        <div className="flex items-center gap-3.5 text-left w-full md:w-auto">
                          <div className="w-9 h-9 rounded bg-white/5 flex items-center justify-center border border-white/5 text-neon-blue">
                            <FileCode className="w-5 h-5 text-neon-blue" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-sans font-bold text-white truncate uppercase">{p.title}</h4>
                            <div className="flex flex-wrap items-center gap-1.5 text-[8px] text-gray-500 uppercase mt-0.5 font-bold">
                              <span>SIZE: {p.fileSize || '620 MB'}</span>
                              <span>|</span>
                              <span>VERSION: {p.fileVersion || 'v1.4'}</span>
                              <span>|</span>
                              <span>PLATFORM: {p.platform}</span>
                            </div>
                          </div>
                        </div>

                        {/* Trigger download button */}
                        <div className="flex items-center justify-between w-full md:w-auto gap-4 border-t border-white/5 md:border-none pt-2 md:pt-0">
                          <div>
                            <span className="text-[9px] text-gray-600 block">SHA-ID SECURE</span>
                            <span className="text-[10px] text-gray-400 font-mono select-all font-bold">{randomToken}</span>
                          </div>

                          <button
                            onClick={() => handleSimulateDownload(p)}
                            disabled={downloadingFileId === p.id}
                            className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase transition flex items-center gap-1.5 cursor-pointer ${
                              downloadingFileId === p.id 
                                ? 'bg-white/5 border border-white/10 text-gray-500 cursor-not-allowed' 
                                : 'bg-neon-blue hover:bg-neon-blue/85 border border-neon-blue/20 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                            }`}
                          >
                            {downloadingFileId === p.id ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin text-neon-blue" />
                                <span>REPAIRING...</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                <span>DECRYPT FILE</span>
                              </>
                            )}
                          </button>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 4. SAVED WISHLIST TAB */}
          {activeTab === 'wishlist' && (
            <div className="flex flex-col gap-5">
              <h3 className="font-display font-black text-sm text-white uppercase tracking-wider mb-2">Saved Operations Wishlist</h3>
              
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-12 p-8 border border-white/5 bg-black/40 rounded-xl flex flex-col items-center">
                  <Heart className="w-8 h-8 text-gray-600 mb-3 animate-ping" />
                  <p className="text-xs text-gray-500 italic">No wish-list assets recorded. Browse core market and check-in products.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {wishlistProducts.map((p) => (
                    <div key={p.id} className="relative">
                      <ProductCard product={p} />
                      <button
                        onClick={() => toggleWishlist(p.id)}
                        className="absolute bottom-5 left-5 p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1 z-20"
                        title="Remove wishholds"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>REMOVE</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 5. PROFILE SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Settings inputs */}
              <div className="md:col-span-7 flex flex-col gap-6">
                <h3 className="font-display font-black text-sm text-white uppercase tracking-wider border-b border-white/5 pb-2">Clearence Configurations</h3>
                
                <form onSubmit={handleSettingsSave} className="flex flex-col gap-4 font-mono">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-gray-500 uppercase">Creator IGN NAME:</span>
                    <input 
                      type="text" 
                      value={tempUsername}
                      onChange={(e) => setTempUsername(e.target.value)}
                      required
                      className="bg-black border border-white/5 rounded-lg py-2 pl-3 pr-3 text-xs text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-gray-500 uppercase">Clearance secret email:</span>
                    <input 
                      type="email" 
                      value={tempEmail}
                      onChange={(e) => setTempEmail(e.target.value)}
                      required
                      className="bg-black border border-white/5 rounded-lg py-2 pl-3 pr-3 text-xs text-white"
                    />
                  </div>

                  {settingsSuccess && (
                    <p className="text-[10px] text-emerald-400 font-bold border-l-2 border-emerald-500 pl-2 uppercase">{settingsSuccess}</p>
                  )}

                  <button
                    type="submit"
                    className="py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer self-start"
                  >
                    SYNCHRONIZE PROFILE
                  </button>
                </form>
              </div>

              {/* REPLENISH CREDIT WALLET (Sandbox utility) */}
              <div className="md:col-span-5 p-5 bg-[#0b0b0f] border border-white/5 rounded-2xl flex flex-col gap-4 text-left shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                <h4 className="font-display font-black text-xs text-white uppercase tracking-wider border-b border-white/5 pb-2 mb-1 flex items-center gap-1">
                  <Wallet className="w-3.5 h-3.5 text-neon-cyan" /> replenish Wallet (SANDBOX)
                </h4>

                <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
                  Inject dummy simulation credits to your credentials to buy premium licenses and dry-run checkout billing templates.
                </p>

                <div className="flex flex-col gap-2.5">
                  <label className="text-[10px] text-gray-500 uppercase font-mono">Replenish Volume Amount:</label>
                  <div className="grid grid-cols-3 gap-2 font-mono">
                    {[50, 100, 250].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setReplenishAmount(val)}
                        className={`py-1.5 rounded-lg border text-xs font-bold transition ${
                          replenishAmount === val 
                            ? 'border-neon-cyan bg-neon-cyan/10 text-white' 
                            : 'border-white/5 bg-black/40 text-gray-400 hover:border-gray-700'
                        }`}
                      >
                        +${val}
                      </button>
                    ))}
                  </div>
                </div>

                {topUpSuccess && (
                  <p className="text-[10px] text-emerald-400 font-bold border-l-2 border-emerald-500 pl-2 uppercase font-mono">{topUpSuccess}</p>
                )}

                <button 
                  onClick={handleTopUp}
                  className="w-full mt-2 py-2.5 px-4 rounded-xl bg-neon-cyan text-obsidian text-xs font-black uppercase tracking-widest text-center shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:opacity-95 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>DEPOSIT METROPOLIS FUNDS</span>
                </button>
              </div>

            </div>
          )}

        </main>

      </div>

    </div>
  );
}
