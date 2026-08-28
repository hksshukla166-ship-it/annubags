import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  MapPin, 
  Check, 
  Sparkles,
  ArrowRight,
  Package,
  Layers,
  Ruler,
  Clock
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductDetailModal: React.FC = () => {
  const { 
    selectedProduct, 
    setSelectedProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setIsCheckoutOpen,
    formatINR 
  } = useStore();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!selectedProduct) return null;

  const isWishlisted = isInWishlist(selectedProduct.id);
  const selectedColor = selectedProduct.colors[selectedColorIndex]?.name || 'Standard';
  const discountPercent = Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100);

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity, selectedColor);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-700/80 rounded-3xl shadow-2xl overflow-hidden text-left my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-zinc-900/90 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-zinc-700 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Column: Image Gallery */}
          <div className="md:col-span-6 p-6 sm:p-8 bg-zinc-900/60 border-b md:border-b-0 md:border-r border-zinc-800 flex flex-col justify-between space-y-4">
            
            {/* Main Active Image */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
              <img
                src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {/* Discount Tag */}
              {discountPercent > 0 && (
                <div className="absolute top-3 left-3 bg-emerald-500 text-black text-xs font-extrabold px-2.5 py-1 rounded-md shadow">
                  {discountPercent}% OFF
                </div>
              )}

              {/* Wishlist button */}
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className="absolute top-3 right-3 p-2.5 rounded-full bg-zinc-900/80 backdrop-blur-md text-white hover:bg-zinc-800 border border-zinc-700"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white text-white' : ''}`} />
              </button>
            </div>

            {/* Thumbnail Selectors */}
            {selectedProduct.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImageIndex === idx ? 'border-white ring-2 ring-white/30' : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}

            {/* Store Pickup Notice */}
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-start gap-2.5 text-xs text-zinc-300">
              <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block">Power House, Bhilai Store Pickup</span>
                <span className="text-zinc-400 text-[11px]">{selectedProduct.storeLocationStatus}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Product Specs & Purchase Actions */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6 max-h-[85vh] overflow-y-auto">
            
            <div className="space-y-4">
              
              {/* Category & Rating */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  {selectedProduct.category} • SKU: {selectedProduct.sku}
                </span>
                <div className="flex items-center gap-1.5 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-white">{selectedProduct.rating}</span>
                  <span className="text-zinc-500">({selectedProduct.reviewsCount} verified)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-snug">
                {selectedProduct.name}
              </h2>

              {/* Pricing */}
              <div className="flex items-baseline gap-3 pb-3 border-b border-zinc-800">
                <span className="text-3xl font-extrabold text-white">
                  {formatINR(selectedProduct.price)}
                </span>
                {selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-base text-zinc-500 line-through">
                    {formatINR(selectedProduct.originalPrice)}
                  </span>
                )}
                <span className="text-xs text-zinc-400 font-medium ml-auto">
                  Inclusive of all taxes & GST
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Color Picker */}
              {selectedProduct.colors && selectedProduct.colors.length > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium text-zinc-300">
                    <span>Select Color: <strong className="text-white">{selectedColor}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedProduct.colors.map((color, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedColorIndex(idx)}
                        className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                          selectedColorIndex === idx
                            ? 'bg-zinc-800 text-white border-white'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-zinc-600"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications Table */}
              <div className="p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2 text-xs">
                <span className="font-bold text-white uppercase tracking-wider text-[11px] block">
                  Product Specifications:
                </span>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-zinc-300">
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Material</span>
                    <span className="font-semibold">{selectedProduct.material}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Dimensions</span>
                    <span className="font-semibold">{selectedProduct.dimensions}</span>
                  </div>
                  {selectedProduct.capacity && (
                    <div>
                      <span className="text-zinc-500 block text-[10px]">Capacity</span>
                      <span className="font-semibold">{selectedProduct.capacity}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Warranty</span>
                    <span className="font-semibold text-emerald-400">{selectedProduct.warranty}</span>
                  </div>
                </div>
              </div>

              {/* Key Features Bullet List */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                  Highlights:
                </span>
                <ul className="space-y-1">
                  {selectedProduct.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-white flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Quantity and Actions Bar */}
            <div className="pt-4 border-t border-zinc-800 space-y-3">
              
              <div className="flex items-center gap-3">
                {/* Quantity stepper */}
                <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-xl px-2 py-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-white font-bold text-base"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-mono font-bold text-sm text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-white font-bold text-base"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <button
                  id="modal-add-to-cart-btn"
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                    isAdded
                      ? 'bg-emerald-500 text-black'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-600'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart ({formatINR(selectedProduct.price * quantity)})</span>
                    </>
                  )}
                </button>
              </div>

              {/* Express 1-Click Buy Now */}
              <button
                id="modal-buy-now-btn"
                onClick={handleBuyNow}
                className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-zinc-200 text-black font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/10 active:scale-[0.98]"
              >
                <span>Express Buy Now with UPI / Card</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
