import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  Tag, 
  Truck, 
  ShieldCheck, 
  Check, 
  Percent,
  Plus,
  Minus
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart,
    cartSubtotal, 
    cartDiscount, 
    cartShippingFee, 
    cartTotal, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon, 
    availableCoupons,
    setIsCheckoutOpen,
    formatINR,
    setActiveView 
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  if (!isCartOpen) return null;

  const freeShippingThreshold = 999;
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));
  const amountNeededForFreeShip = Math.max(0, freeShippingThreshold - cartSubtotal);

  const handleApplyCoupon = (codeToApply?: string) => {
    const code = codeToApply || couponCode;
    if (!code.trim()) return;

    setCouponError('');
    setCouponSuccess('');
    const result = applyCoupon(code);
    if (result.success) {
      setCouponSuccess(result.message);
      setCouponCode('');
    } else {
      setCouponError(result.message);
    }
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="absolute inset-y-0 right-0 max-w-full flex pl-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-800 text-white flex flex-col justify-between shadow-2xl">
          
          {/* Header */}
          <div className="p-5 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-900/50">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white text-black flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-white">Your Shopping Cart</h3>
                <p className="text-xs text-zinc-400">
                  {cart.length} item{cart.length !== 1 ? 's' : ''} in bag
                </p>
              </div>
            </div>
            <button
              id="close-cart-drawer"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-3 bg-zinc-900/90 border-b border-zinc-800/60 text-left">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
                <Truck className="w-3.5 h-3.5 text-emerald-400" />
                {amountNeededForFreeShip > 0 ? (
                  <span>Add <strong className="text-white">{formatINR(amountNeededForFreeShip)}</strong> more for <strong>FREE Bhilai Delivery</strong></span>
                ) : (
                  <span className="text-emerald-400 font-bold">🎉 Free Delivery Unlocked!</span>
                )}
              </span>
              <span className="text-zinc-500 font-mono">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-white transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 text-left divide-y divide-zinc-800/60">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}`} className="pt-4 first:pt-0 flex gap-3.5 items-center">
                  {/* Thumbnail */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover bg-zinc-900 border border-zinc-800 flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      Color: <span className="text-zinc-200 font-medium">{item.selectedColor}</span>
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-extrabold text-white">
                        {formatINR(item.product.price * item.quantity)}
                      </span>

                      {/* Quantity Stepper */}
                      <div className="flex items-center bg-zinc-900 border border-zinc-700/80 rounded-lg">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Item */}
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-base text-white">Your cart is empty</h4>
                  <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                    Explore our collection of hard trolley suitcases, ladies purses, and wallets.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setActiveView('catalog');
                  }}
                  className="px-5 py-2.5 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            )}
          </div>

          {/* Footer & Checkout Area (Only if cart has items) */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-zinc-800 bg-zinc-950 space-y-4 text-left">
              
              {/* Promo Code Input */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter promo code (e.g. BHILAI10)"
                      className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-xs uppercase font-mono rounded-xl pl-8 pr-3 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                    />
                    <Tag className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>
                  <button
                    onClick={() => handleApplyCoupon()}
                    className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-xl border border-zinc-600 transition-colors"
                  >
                    Apply
                  </button>
                </div>

                {couponError && <p className="text-[11px] text-red-400">{couponError}</p>}
                {couponSuccess && <p className="text-[11px] text-emerald-400">{couponSuccess}</p>}

                {/* Available Coupon Chips */}
                {!appliedCoupon && (
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    <span className="text-[10px] text-zinc-500">Suggested:</span>
                    {availableCoupons.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => handleApplyCoupon(c.code)}
                        className="px-2 py-0.5 bg-zinc-900 border border-dashed border-zinc-700 text-[10px] font-mono text-zinc-300 rounded hover:border-white hover:text-white"
                      >
                        {c.code} ({c.discountType === 'percentage' ? `${c.discountValue}%` : `₹${c.discountValue}`})
                      </button>
                    ))}
                  </div>
                )}

                {appliedCoupon && (
                  <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-950/40 border border-emerald-800/80 text-xs">
                    <span className="text-emerald-400 font-mono font-bold">
                      Code {appliedCoupon.code} applied!
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-zinc-400 hover:text-white text-[11px] underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs pt-2 border-t border-zinc-800/80">
                <div className="flex justify-between text-zinc-400">
                  <span>Bag Subtotal</span>
                  <span className="font-mono text-zinc-200">{formatINR(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span className="font-mono font-semibold">-{formatINR(cartDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>Delivery (Bhilai / Chhattisgarh)</span>
                  <span className="font-mono text-zinc-200">
                    {cartShippingFee === 0 ? <strong className="text-emerald-400">FREE</strong> : formatINR(cartShippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-zinc-800">
                  <span>Estimated Total</span>
                  <span className="font-mono text-base">{formatINR(cartTotal)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                id="cart-checkout-proceed-btn"
                onClick={handleProceedCheckout}
                className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-zinc-200 text-black font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/10 active:scale-[0.98] cursor-pointer"
              >
                <span>Proceed to Secure Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
                  UPI • 256-Bit SSL Encrypted
                </span>
                <span>•</span>
                <span>Direct Bhilai Store Billing</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
