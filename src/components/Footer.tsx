import React from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  ShieldCheck, 
  Truck, 
  Lock, 
  ArrowUp,
  MessageCircle,
  Package,
  Heart
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_METADATA } from '../data/reviews';

export const Footer: React.FC = () => {
  const { setActiveView, setActiveCategory } = useStore();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="store-footer" className="bg-zinc-950 border-t border-zinc-800/80 text-zinc-400 text-left pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-display font-extrabold text-lg">
                AB
              </div>
              <div>
                <span className="font-display font-bold text-xl text-white tracking-tight block uppercase">
                  Annu Bag House
                </span>
                <span className="text-[11px] text-zinc-500 font-medium">
                  Circular Market, Bhilai, CG 491001
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Chhattisgarh&apos;s trusted bag shop for heavy-duty trolley bags, designer ladies purses, executive men&apos;s wallets, and waterproof college backpacks.
            </p>

            {/* Google Rating Pill */}
            <div className="inline-flex items-center gap-2 p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <strong className="text-white">4.65 / 5.0</strong>
              <span className="text-zinc-500">Google Verified Store</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={`tel:${STORE_METADATA.phone.replace(/\s/g, '')}`}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-semibold flex items-center gap-1.5"
              >
                <Phone className="w-3 h-3 text-zinc-400" />
                <span>Call Shop</span>
              </a>

              <a
                href={`https://wa.me/918889441313?text=Hello%20Annu%20Bag%20House,%20I%20have%20an%20inquiry`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-400 border border-emerald-800 text-xs font-semibold flex items-center gap-1.5"
              >
                <MessageCircle className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Explore Bag Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    setActiveView('catalog');
                    setActiveCategory('trolley');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Trolley & Hard Suitcases (20&quot;, 24&quot;, 28&quot;)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('catalog');
                    setActiveCategory('handbags');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Ladies Luxury Handbags & Totes
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('catalog');
                    setActiveCategory('purses');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Evening Clutches & Wristlet Purses
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('catalog');
                    setActiveCategory('wallets');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Men&apos;s Hunter Genuine Leather Wallets
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('catalog');
                    setActiveCategory('backpacks');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Anti-Theft Laptop & College Backpacks
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('catalog');
                    setActiveCategory('duffel');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Travel Duffel & Weekender Gym Bags
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service & Real-Time Tracking (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Order & Support
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    setActiveView('tracking');
                    scrollToTop();
                  }}
                  className="hover:text-white text-emerald-400 font-medium transition-colors flex items-center gap-1"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Real-Time Tracking</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('store-info');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Bhilai Showroom Directions
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('store-info');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Customer Reviews (4.65★)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('wishlist');
                    scrollToTop();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Saved Wishlist
                </button>
              </li>
            </ul>
          </div>

          {/* Store Location & Timings (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">
              Bhilai Store Location
            </h4>
            <div className="space-y-2 text-zinc-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                <span>{STORE_METADATA.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <span>{STORE_METADATA.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-emerald-400 font-semibold">{STORE_METADATA.hours} (All 7 Days)</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Trust & Copyright */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1 text-zinc-400">
              <ShieldCheck className="w-3.5 h-3.5 text-zinc-300" />
              100% Secure Checkout (UPI, Cards & NetBanking)
            </span>
            <span>•</span>
            <span>All India Insured Express Delivery</span>
          </div>

          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} Annu Bag House Bhilai. All rights reserved.</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
