import React, { useState, useRef, useEffect } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Truck, 
  Phone, 
  MapPin, 
  Star, 
  Clock, 
  Menu, 
  X, 
  ShieldCheck, 
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_METADATA } from '../data/reviews';

export const Header: React.FC = () => {
  const { 
    cartCount, 
    wishlist, 
    setIsCartOpen, 
    activeView, 
    setActiveView, 
    searchQuery, 
    setSearchQuery, 
    products, 
    setSelectedProduct,
    setActiveCategory
  } = useStore();

  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<typeof products>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Handle instant search dropdown
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.material.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, products]);

  // Click outside search to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchResults([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header id="store-header" className="sticky top-0 z-40 w-full bg-[#09090b]/95 backdrop-blur-md border-b border-zinc-800/80">
      {/* Top micro announcement bar */}
      <div id="top-announcement-bar" className="bg-zinc-950 border-b border-zinc-800/50 py-1.5 px-4 text-xs font-medium text-zinc-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-zinc-200">
              <MapPin className="w-3.5 h-3.5 text-zinc-400" />
              <span>{STORE_METADATA.address}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{STORE_METADATA.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <div className="flex items-center gap-1 text-zinc-300 bg-zinc-900/80 px-2 py-0.5 rounded border border-zinc-800">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="font-semibold text-white">4.65</span>
              <span className="text-zinc-400 text-[11px]">(465+ Google Reviews)</span>
            </div>
            <a 
              href={`tel:${STORE_METADATA.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-zinc-400" />
              <span>{STORE_METADATA.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Brand Identity */}
          <div 
            id="brand-logo-button"
            onClick={() => {
              setActiveView('home');
              setActiveCategory('all');
            }} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-white text-black flex items-center justify-center font-display font-extrabold text-xl tracking-tighter shadow-lg shadow-white/10 group-hover:scale-105 transition-transform duration-300">
              AB
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors uppercase">
                  Annu Bag House
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-zinc-800 text-zinc-300 rounded border border-zinc-700">
                  Bhilai
                </span>
              </div>
              <span className="text-[11px] text-zinc-400 font-medium tracking-wide">
                Trolley Bags • Handbags • Purses • Wallets
              </span>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-md relative mx-4">
            <div className="relative w-full">
              <input
                id="desktop-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trolley bags, leather wallets, purses, backpacks..."
                className="w-full bg-zinc-900/90 text-white placeholder-zinc-500 text-sm rounded-full pl-11 pr-10 py-2.5 border border-zinc-700/80 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Instant Search Dropdown */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-zinc-700/90 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-zinc-800">
                <div className="p-2.5 bg-zinc-950 text-xs font-medium text-zinc-400 uppercase tracking-wider flex justify-between">
                  <span>Search Suggestions</span>
                  <span>{searchResults.length} items</span>
                </div>
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedProduct(item);
                      setSearchResults([]);
                    }}
                    className="p-3 hover:bg-zinc-800/80 cursor-pointer flex items-center gap-3 transition-colors"
                  >
                    <img 
                      src={item.images[0]} 
                      alt={item.name} 
                      className="w-12 h-12 object-cover rounded-lg bg-zinc-800 border border-zinc-700" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-white truncate">{item.name}</h4>
                      <p className="text-xs text-zinc-400">{item.material}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-white">₹{item.price.toLocaleString('en-IN')}</span>
                      <span className="block text-[11px] text-zinc-500 line-through">₹{item.originalPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))}
                <div 
                  onClick={() => {
                    setActiveView('catalog');
                    setSearchResults([]);
                  }}
                  className="p-2.5 bg-zinc-950/80 hover:bg-zinc-800 text-center text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer transition-colors"
                >
                  View all matching products &rarr;
                </div>
              </div>
            )}
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              id="nav-home-btn"
              onClick={() => {
                setActiveView('home');
                setActiveCategory('all');
              }}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeView === 'home' ? 'text-white bg-zinc-800/90' : 'text-zinc-300 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              Home
            </button>
            <button
              id="nav-catalog-btn"
              onClick={() => setActiveView('catalog')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeView === 'catalog' ? 'text-white bg-zinc-800/90' : 'text-zinc-300 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              Shop Catalog
            </button>
            <button
              id="nav-tracking-btn"
              onClick={() => setActiveView('tracking')}
              className={`px-3 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-1.5 transition-colors ${
                activeView === 'tracking' ? 'text-white bg-zinc-800/90' : 'text-zinc-300 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              <Truck className="w-4 h-4 text-emerald-400" />
              <span>Track Order</span>
            </button>
            <button
              id="nav-store-info-btn"
              onClick={() => setActiveView('store-info')}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeView === 'store-info' ? 'text-white bg-zinc-800/90' : 'text-zinc-300 hover:text-white hover:bg-zinc-800/40'
              }`}
            >
              Bhilai Store & Reviews
            </button>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2">
            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
              className="md:hidden p-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              id="header-wishlist-button"
              onClick={() => setActiveView('wishlist')}
              className={`p-2.5 rounded-xl transition-colors relative ${
                activeView === 'wishlist' ? 'text-white bg-zinc-800' : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80'
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-white text-white' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white text-black text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              id="header-cart-button"
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2.5 bg-white text-black hover:bg-zinc-200 px-4 py-2.5 rounded-xl font-medium text-sm transition-all shadow-md active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-black" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-semibold">Cart</span>
              {cartCount > 0 && (
                <span className="hidden sm:inline-block bg-black text-white text-xs px-1.5 py-0.5 rounded font-mono">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expandable */}
        {isSearchExpanded && (
          <div className="md:hidden py-3 border-t border-zinc-800">
            <div className="relative">
              <input
                id="mobile-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trolley bags, purses, wallets..."
                className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl pl-10 pr-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
            {searchResults.length > 0 && (
              <div className="mt-2 bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden divide-y divide-zinc-800">
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedProduct(item);
                      setIsSearchExpanded(false);
                    }}
                    className="p-3 flex items-center gap-3"
                  >
                    <img src={item.images[0]} alt={item.name} className="w-10 h-10 object-cover rounded bg-zinc-800" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">{item.name}</p>
                      <p className="text-xs text-zinc-400">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => {
              setActiveView('home');
              setActiveCategory('all');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-zinc-800"
          >
            Home Overview
          </button>
          <button
            onClick={() => {
              setActiveView('catalog');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-zinc-800"
          >
            All Bags & Luggage Catalog
          </button>
          <button
            onClick={() => {
              setActiveView('tracking');
              setIsMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-zinc-800"
          >
            <span className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-400" />
              Real-Time Order Tracking
            </span>
            <span className="text-xs px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded font-mono">Live</span>
          </button>
          <button
            onClick={() => {
              setActiveView('store-info');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-zinc-800"
          >
            Bhilai Store Directions & Google Reviews (4.65★)
          </button>
          <button
            onClick={() => {
              setActiveView('wishlist');
              setIsMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white hover:bg-zinc-800"
          >
            My Wishlist ({wishlist.length})
          </button>

          <div className="pt-4 border-t border-zinc-800 grid grid-cols-2 gap-2">
            <a
              href={`tel:${STORE_METADATA.phone.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-semibold text-white"
            >
              <Phone className="w-3.5 h-3.5 text-zinc-400" />
              Call Shop
            </a>
            <a
              href={`https://wa.me/918889441313?text=Hello%20Annu%20Bag%20House,%20I%20want%20to%20inquire%20about%20bags`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-950/40 border border-emerald-800/80 text-xs font-semibold text-emerald-400"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
