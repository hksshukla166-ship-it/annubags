/**
 * Annu Bag House - Official E-Commerce Store
 * Power House, Circular Market, Bhilai, Chhattisgarh 491001
 * Phone: 088894 41313
 */

import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTracking } from './components/OrderTracking';
import { StoreInfoSection } from './components/StoreInfoSection';
import { WishlistModal } from './components/WishlistModal';
import { Footer } from './components/Footer';
import { MessageCircle, Phone, Truck, ShieldCheck, Sparkles, MapPin } from 'lucide-react';
import { STORE_METADATA } from './data/reviews';

const MainStoreContent: React.FC = () => {
  const { activeView, setActiveView } = useStore();

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col selection:bg-white selection:text-black">
      {/* Top Main Navigation Header */}
      <Header />

      {/* Main Content Area based on Active View */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <Hero />
            <ProductGrid />
            <StoreInfoSection />
          </>
        )}

        {activeView === 'catalog' && (
          <div className="pt-4">
            <ProductGrid />
          </div>
        )}

        {activeView === 'tracking' && (
          <OrderTracking />
        )}

        {activeView === 'store-info' && (
          <div className="pt-4">
            <StoreInfoSection />
          </div>
        )}

        {activeView === 'reviews' && (
          <div className="pt-4">
            <StoreInfoSection />
          </div>
        )}

        {activeView === 'wishlist' && (
          <WishlistModal />
        )}
      </main>

      {/* Global Modals and Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />

      {/* Floating Action Button for Direct WhatsApp & Store Call */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
        <a
          href="https://wa.me/918889441313?text=Hello%20Annu%20Bag%20House,%20I%20am%20interested%20in%20bags%20from%20your%20Bhilai%20store"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl shadow-emerald-900/50 hover:scale-105 transition-all"
          title="Chat with Annu Bag House on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300">
            WhatsApp Store Inquiry
          </span>
        </a>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainStoreContent />
    </StoreProvider>
  );
}
