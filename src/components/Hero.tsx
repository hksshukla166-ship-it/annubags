import React from 'react';
import { 
  ShieldCheck, 
  Truck, 
  Star, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Package, 
  PhoneCall,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_METADATA } from '../data/reviews';

export const Hero: React.FC = () => {
  const { setActiveView, setActiveCategory } = useStore();

  return (
    <section className="relative overflow-hidden bg-[#09090b] border-b border-zinc-800/80 pt-8 pb-16 lg:py-20 bg-dot-pattern">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-72 h-72 bg-zinc-800/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Store Verified Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 shadow-inner">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="text-xs font-semibold text-zinc-200 tracking-wide">
                POWER HOUSE • CIRCULAR MARKET • BHILAI
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1]">
                Crafted For Journey. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
                  Built For Distinction.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 font-normal max-w-xl leading-relaxed">
                Welcome to <strong className="text-zinc-200">Annu Bag House</strong> — Chhattisgarh&apos;s premier destination for heavy-duty 360° trolley bags, luxury ladies handbags, genuine leather wallets, and college backpacks.
              </p>
            </div>

            {/* Google Reviews Trust Pill */}
            <div 
              onClick={() => setActiveView('store-info')}
              className="inline-flex items-center gap-3 p-2.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 cursor-pointer transition-all hover:bg-zinc-800/60"
            >
              <div className="flex items-center gap-1 bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-800">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white text-xs ml-1">4.65</span>
              </div>
              <div className="text-xs text-left">
                <span className="text-zinc-300 font-semibold block">Google Verified Store</span>
                <span className="text-zinc-500 text-[11px]">465+ Reviews • &ldquo;Good quality & best price&rdquo;</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-500 ml-1" />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-shop-all-button"
                onClick={() => {
                  setActiveView('catalog');
                  setActiveCategory('all');
                }}
                className="px-6 py-3.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-xl shadow-white/5 active:scale-95 cursor-pointer"
              >
                <span>Shop Bag Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-track-order-button"
                onClick={() => setActiveView('tracking')}
                className="px-5 py-3.5 rounded-xl bg-zinc-900/90 text-zinc-200 font-medium text-sm border border-zinc-700/90 hover:bg-zinc-800 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
              >
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>Track Live Order</span>
              </button>

              <button
                id="hero-store-visit-button"
                onClick={() => setActiveView('store-info')}
                className="px-4 py-3.5 rounded-xl bg-transparent text-zinc-400 font-medium text-sm hover:text-zinc-200 hover:bg-zinc-900/50 transition-all flex items-center gap-1.5"
              >
                <MapPin className="w-4 h-4 text-zinc-400" />
                <span>Store Location</span>
              </button>
            </div>

            {/* Quick Guarantees Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-zinc-800/80">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <ShieldCheck className="w-4 h-4 text-zinc-200 flex-shrink-0" />
                <span>Up to 5 Yr Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Truck className="w-4 h-4 text-zinc-200 flex-shrink-0" />
                <span>Same-Day Bhilai Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-zinc-200 flex-shrink-0" />
                <span>100% Genuine Leather & Shell</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Product Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Featured Card */}
              <div className="relative rounded-3xl bg-zinc-900/90 p-4 border border-zinc-700/80 shadow-2xl shadow-black/80 overflow-hidden group">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-950">
                  <img
                    src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=1000&q=80"
                    alt="Annu Bag House Trolley Showcase"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
                  
                  {/* Floating Tag */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-black text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow">
                    Bhilai Best Seller
                  </div>

                  {/* Rating Tag */}
                  <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-zinc-700 flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>4.9 (300+ sold)</span>
                  </div>

                  {/* Card Bottom Details */}
                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Hard-Shell Polycarbonate</span>
                    <h3 className="text-base font-bold text-white leading-snug">
                      Royale Stealth 360° TSA Trolley Suitcase
                    </h3>
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-extrabold text-white">₹3,499</span>
                        <span className="text-xs text-zinc-500 line-through">₹6,999</span>
                        <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/60">50% OFF</span>
                      </div>
                      <button
                        onClick={() => {
                          setActiveView('catalog');
                          setActiveCategory('trolley');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white text-black text-xs font-bold hover:bg-zinc-200 transition-colors"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>

                {/* Micro floating sub-cards */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div 
                    onClick={() => {
                      setActiveView('catalog');
                      setActiveCategory('handbags');
                    }}
                    className="p-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700 cursor-pointer flex items-center gap-2.5 transition-colors"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80" 
                      alt="Handbag" 
                      className="w-10 h-10 object-cover rounded-lg bg-zinc-800" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 text-left">
                      <p className="text-xs font-semibold text-zinc-200 truncate">Ladies Handbags</p>
                      <p className="text-[11px] text-zinc-400">From ₹1,499</p>
                    </div>
                  </div>

                  <div 
                    onClick={() => {
                      setActiveView('catalog');
                      setActiveCategory('wallets');
                    }}
                    className="p-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 hover:border-zinc-700 cursor-pointer flex items-center gap-2.5 transition-colors"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=200&q=80" 
                      alt="Wallet" 
                      className="w-10 h-10 object-cover rounded-lg bg-zinc-800" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 text-left">
                      <p className="text-xs font-semibold text-zinc-200 truncate">Men&apos;s Wallets</p>
                      <p className="text-[11px] text-zinc-400">From ₹699</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
