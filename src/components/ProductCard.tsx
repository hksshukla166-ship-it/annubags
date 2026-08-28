import React, { useState } from 'react';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Eye, 
  Check, 
  ShieldCheck,
  MapPin
} from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setSelectedProduct, 
    formatINR 
  } = useStore();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const selectedColor = product.colors[selectedColorIndex]?.name || 'Standard';
  const isWishlisted = isInWishlist(product.id);
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, selectedColor);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1500);
  };

  const handleCardClick = () => {
    setSelectedProduct(product);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800/90 hover:border-zinc-600/80 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-white/[0.03] cursor-pointer"
    >
      {/* Product Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-zinc-950">
        <img
          src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="inline-block px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider bg-white text-black rounded-md shadow">
              Bestseller
            </span>
          )}
          {product.isNewArrival && (
            <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-zinc-950/90 text-zinc-100 border border-zinc-700 px-2 py-0.5 rounded-md">
              New Arrival
            </span>
          )}
          {discountPercent > 0 && (
            <span className="inline-block px-2 py-0.5 text-[10px] font-bold bg-emerald-950/90 text-emerald-300 border border-emerald-800/60 rounded-md">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
            isWishlisted
              ? 'bg-white text-black shadow-lg'
              : 'bg-zinc-900/80 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-zinc-700/60'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-black' : ''}`} />
        </button>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="w-full py-2 px-3 rounded-xl bg-zinc-950/90 hover:bg-zinc-950 text-white text-xs font-semibold backdrop-blur-md border border-zinc-700 shadow-xl flex items-center justify-center gap-1.5 transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick Specs & Details</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="flex flex-col flex-1 p-4 text-left justify-between space-y-3">
        
        <div className="space-y-1.5">
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="uppercase font-semibold tracking-wider text-[10px] text-zinc-400">
              {product.category}
            </span>
            <div className="flex items-center gap-1 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-800">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="font-bold text-white text-[11px]">{product.rating}</span>
              <span className="text-zinc-500 text-[10px]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="text-sm font-bold text-white group-hover:text-zinc-200 line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Material & Store Stock */}
          <p className="text-xs text-zinc-400 line-clamp-1">
            {product.material}
          </p>
        </div>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
            <span className="text-[10px] text-zinc-400 font-medium mr-1">Colors:</span>
            {product.colors.map((color, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedColorIndex(idx)}
                title={color.name}
                className={`w-4 h-4 rounded-full border transition-all ${
                  selectedColorIndex === idx
                    ? 'ring-2 ring-white ring-offset-2 ring-offset-zinc-900 scale-110'
                    : 'border-zinc-600 opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
            <span className="text-[10px] text-zinc-400 ml-1 truncate max-w-[90px]">
              {selectedColor}
            </span>
          </div>
        )}

        {/* Price & Action Button */}
        <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-white">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-zinc-500 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-400 block font-medium">
              In Stock (Bhilai Store)
            </span>
          </div>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow active:scale-95 ${
              isAddedRecently
                ? 'bg-emerald-500 text-black'
                : 'bg-white text-black hover:bg-zinc-200'
            }`}
          >
            {isAddedRecently ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
