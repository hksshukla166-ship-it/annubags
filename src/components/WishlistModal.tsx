import React from 'react';
import { 
  Heart, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  Star, 
  X 
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WishlistModal: React.FC = () => {
  const { 
    wishlist, 
    products, 
    toggleWishlist, 
    addToCart, 
    activeView, 
    setActiveView, 
    formatINR 
  } = useStore();

  if (activeView !== 'wishlist') return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="py-12 bg-[#09090b] min-h-screen text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white flex items-center gap-2">
              <Heart className="w-6 h-6 text-white fill-white" />
              <span>Your Saved Bags ({wishlist.length})</span>
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Save your favorite trolley suitcases, handbags, and wallets for later.
            </p>
          </div>

          <button
            onClick={() => setActiveView('catalog')}
            className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-300 transition-colors"
          >
            &larr; Back to Catalog
          </button>
        </div>

        {/* Wishlist Items Grid */}
        {wishlistedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistedProducts.map((product) => (
              <div
                key={product.id}
                className="group relative flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all p-4 space-y-3"
              >
                {/* Image */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-zinc-900">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-white hover:text-red-400 transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Details */}
                <div className="space-y-1 flex-1">
                  <span className="text-[10px] uppercase font-bold text-zinc-400">{product.category}</span>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{product.name}</h4>
                  <div className="flex items-baseline gap-1.5 pt-1">
                    <span className="text-sm font-extrabold text-white">{formatINR(product.price)}</span>
                    <span className="text-xs text-zinc-500 line-through">{formatINR(product.originalPrice)}</span>
                  </div>
                </div>

                {/* Add to cart CTA */}
                <button
                  onClick={() => addToCart(product, 1, product.colors[0]?.name)}
                  className="w-full py-2 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-1.5 shadow"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Move to Cart</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center rounded-3xl bg-zinc-950/60 border border-zinc-800 space-y-4">
            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-600">
              <Heart className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">Your wishlist is empty</h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                Explore Annu Bag House catalog and click the heart icon on any trolley, handbag, or wallet to save it here.
              </p>
            </div>
            <button
              onClick={() => setActiveView('catalog')}
              className="px-5 py-2.5 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors"
            >
              Browse Catalog
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
