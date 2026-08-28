import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, StoreReview } from '../types';
import { PRODUCTS } from '../data/products';
import { INITIAL_REVIEWS } from '../data/reviews';

interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minAmount: number;
  description: string;
}

const AVAILABLE_COUPONS: Coupon[] = [
  { code: 'BHILAI10', discountType: 'percentage', discountValue: 10, minAmount: 999, description: '10% OFF for Bhilai & Chhattisgarh shoppers' },
  { code: 'ANNU500', discountType: 'fixed', discountValue: 500, minAmount: 2499, description: '₹500 OFF on premium luggage & leather collection' },
  { code: 'FREESHIP', discountType: 'fixed', discountValue: 99, minAmount: 499, description: 'Free Express Same-Day Delivery across Bhilai' },
];

const INITIAL_SAMPLE_ORDER: Order = {
  id: 'ABH-84920',
  date: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
  items: [
    {
      product: PRODUCTS[0],
      quantity: 1,
      selectedColor: 'Obsidian Black',
    },
    {
      product: PRODUCTS[6],
      quantity: 1,
      selectedColor: 'Classic Black',
    }
  ],
  subtotal: 4198,
  discount: 419,
  shippingFee: 0,
  total: 3779,
  status: 'out_for_delivery',
  estimatedDelivery: 'Today by 7:30 PM',
  paymentMethod: 'upi',
  paymentId: 'UPI-9842189241@okhdfcbank',
  customerName: 'Deepak Motwani',
  customerPhone: '9888944131',
  customerEmail: 'deepak.motwani@gmail.com',
  shippingAddress: {
    street: 'Plot 14, Near Civic Centre, Sector 6',
    city: 'Bhilai',
    state: 'Chhattisgarh',
    pincode: '490006',
    landmark: 'Opposite Nehru Art Gallery',
  },
  deliveryType: 'express_bhilai',
  courierName: 'Annu Bag House Express Dispatch (Bhilai Local)',
  trackingNumber: 'TRK-BHL-491001-928',
  riderName: 'Vikram Verma',
  riderPhone: '+91 94252 88412',
  trackingSteps: [
    {
      status: 'confirmed',
      title: 'Order Confirmed & Paid via UPI',
      description: 'Order received at Annu Bag House Central Terminal (Circular Market, Bhilai)',
      location: 'Circular Market, Power House, Bhilai',
      timestamp: 'Today, 02:30 PM',
      isCompleted: true,
      isCurrent: false,
    },
    {
      status: 'packed',
      title: 'Quality Inspected & Box Packed',
      description: 'Inspected for zippers, seams & locks. Packed in tamper-proof protective carton.',
      location: 'Annu Bag House Store Hub, Bhilai 491001',
      timestamp: 'Today, 03:45 PM',
      isCompleted: true,
      isCurrent: false,
    },
    {
      status: 'dispatched',
      title: 'Handed to Express Local Courier',
      description: 'Departed from Power House dispatch counter for local sector delivery.',
      location: 'Power House Hub, Bhilai',
      timestamp: 'Today, 05:10 PM',
      isCompleted: true,
      isCurrent: false,
    },
    {
      status: 'out_for_delivery',
      title: 'Out for Delivery with Rider',
      description: 'Rider Vikram Verma (+91 94252 88412) is on the way with your luggage parcel.',
      location: 'Sector 6 / Civic Centre Route, Bhilai',
      timestamp: 'Today, 06:15 PM',
      isCompleted: false,
      isCurrent: true,
    },
    {
      status: 'delivered',
      title: 'Delivered to Customer',
      description: 'Package handed over with warranty card and GST bill.',
      location: 'Customer Address, Sector 6, Bhilai',
      timestamp: 'Estimated 07:30 PM',
      isCompleted: false,
      isCurrent: false,
    },
  ],
};

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  reviews: StoreReview[];
  activeCategory: string;
  searchQuery: string;
  selectedProduct: Product | null;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  activeView: 'home' | 'catalog' | 'tracking' | 'store-info' | 'reviews' | 'wishlist';
  appliedCoupon: Coupon | null;
  activeTrackingOrder: Order | null;
  
  // Actions
  setActiveCategory: (cat: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedProduct: (product: Product | null) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setActiveView: (view: 'home' | 'catalog' | 'tracking' | 'store-info' | 'reviews' | 'wishlist') => void;
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string, color: string) => void;
  updateCartQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'date' | 'status' | 'trackingSteps' | 'trackingNumber' | 'courierName'>) => Order;
  setActiveTrackingOrder: (order: Order | null) => void;
  trackOrderById: (orderIdOrPhone: string) => Order | null;
  advanceOrderStep: (orderId: string) => void;
  addReview: (review: Omit<StoreReview, 'id' | 'date'>) => void;
  
  // Computations
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartShippingFee: number;
  cartTotal: number;
  availableCoupons: Coupon[];
  formatINR: (amount: number) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<'home' | 'catalog' | 'tracking' | 'store-info' | 'reviews' | 'wishlist'>('home');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(INITIAL_SAMPLE_ORDER);

  // Cart state with localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('annu_bag_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state with localStorage
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('annu_bag_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders state with localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('annu_bag_orders');
      return saved ? JSON.parse(saved) : [INITIAL_SAMPLE_ORDER];
    } catch {
      return [INITIAL_SAMPLE_ORDER];
    }
  });

  // Reviews state with localStorage
  const [reviews, setReviews] = useState<StoreReview[]>(() => {
    try {
      const saved = localStorage.getItem('annu_bag_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem('annu_bag_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  // Persist wishlist
  useEffect(() => {
    try {
      localStorage.setItem('annu_bag_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  // Persist orders
  useEffect(() => {
    try {
      localStorage.setItem('annu_bag_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  // Persist reviews
  useEffect(() => {
    try {
      localStorage.setItem('annu_bag_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  const addToCart = (product: Product, quantity = 1, color?: string) => {
    const selectedColor = color || product.colors[0]?.name || 'Standard';
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedColor }];
      }
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, color: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.selectedColor === color)));
  };

  const updateCartQuantity = (productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedColor === color ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const formatINR = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Cart calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  let cartDiscount = 0;
  if (appliedCoupon) {
    if (cartSubtotal >= appliedCoupon.minAmount) {
      if (appliedCoupon.discountType === 'percentage') {
        cartDiscount = Math.round((cartSubtotal * appliedCoupon.discountValue) / 100);
      } else {
        cartDiscount = appliedCoupon.discountValue;
      }
    }
  }

  // Free shipping on orders over ₹999 or with FREESHIP coupon
  const cartShippingFee = cartSubtotal >= 999 || appliedCoupon?.code === 'FREESHIP' || cartSubtotal === 0 ? 0 : 99;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartShippingFee);

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find((c) => c.code === cleanCode);
    if (!found) {
      return { success: false, message: 'Invalid promo code. Try BHILAI10 or ANNU500.' };
    }
    if (cartSubtotal < found.minAmount) {
      return {
        success: false,
        message: `Minimum order of ${formatINR(found.minAmount)} required for code ${found.code}.`,
      };
    }
    setAppliedCoupon(found);
    return { success: true, message: `Coupon ${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const placeOrder = (
    orderData: Omit<Order, 'id' | 'date' | 'status' | 'trackingSteps' | 'trackingNumber' | 'courierName'>
  ): Order => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const orderId = `ABH-${randomNum}`;
    const trackingNumber = `TRK-BHL-${Date.now().toString().slice(-6)}`;
    const currentTime = new Date();
    const formattedTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: currentTime.toISOString(),
      status: 'confirmed',
      courierName: orderData.deliveryType === 'express_bhilai' ? 'Annu Bag House Same-Day Express (Bhilai)' : 'BlueDart / DTDC Express Courier',
      trackingNumber,
      riderName: orderData.deliveryType === 'express_bhilai' ? 'Ramesh Dewangan (Store Dispatch)' : undefined,
      riderPhone: orderData.deliveryType === 'express_bhilai' ? '+91 88894 41313' : undefined,
      trackingSteps: [
        {
          status: 'confirmed',
          title: 'Order Confirmed & Payment Verified',
          description: `Payment of ${formatINR(orderData.total)} confirmed via ${orderData.paymentMethod.toUpperCase()}. Order sent to Annu Bag House Bhilai packing team.`,
          location: 'Power House, Circular Market, Bhilai 491001',
          timestamp: `Today, ${formattedTime}`,
          isCompleted: true,
          isCurrent: true,
        },
        {
          status: 'packed',
          title: 'Quality Checking & Box Packaging',
          description: 'Inspecting zippers, handles, locks & stitching at Circular Market store.',
          location: 'Annu Bag House Warehouse, Bhilai',
          timestamp: 'Expected within 1-2 hours',
          isCompleted: false,
          isCurrent: false,
        },
        {
          status: 'dispatched',
          title: 'Dispatched from Store Terminal',
          description: 'Assigned to courier transit hub for delivery to your address.',
          location: 'Power House Dispatch Hub, Bhilai',
          timestamp: 'Pending packaging',
          isCompleted: false,
          isCurrent: false,
        },
        {
          status: 'out_for_delivery',
          title: 'Out for Delivery to Your Doorstep',
          description: 'Delivery rider is out for final delivery with OTP verification.',
          location: `${orderData.shippingAddress.city || 'Bhilai'}, ${orderData.shippingAddress.pincode || '491001'}`,
          timestamp: 'Scheduled',
          isCompleted: false,
          isCurrent: false,
        },
        {
          status: 'delivered',
          title: 'Delivered & Completed',
          description: 'Handed over to customer with official Annu Bag House warranty slip.',
          location: orderData.shippingAddress.street,
          timestamp: orderData.estimatedDelivery,
          isCompleted: false,
          isCurrent: false,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingOrder(newOrder);
    clearCart();
    return newOrder;
  };

  const trackOrderById = (orderIdOrPhone: string): Order | null => {
    const query = orderIdOrPhone.trim().toLowerCase();
    if (!query) return null;

    const found = orders.find(
      (o) =>
        o.id.toLowerCase() === query ||
        o.customerPhone.toLowerCase().includes(query) ||
        o.trackingNumber.toLowerCase() === query
    );

    if (found) {
      setActiveTrackingOrder(found);
      return found;
    }
    return null;
  };

  const advanceOrderStep = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        const currentStepIndex = order.trackingSteps.findIndex((s) => s.isCurrent);
        if (currentStepIndex === -1 || currentStepIndex >= order.trackingSteps.length - 1) {
          return order;
        }

        const nextStepIndex = currentStepIndex + 1;
        const nextStatus = order.trackingSteps[nextStepIndex].status;
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const updatedSteps = order.trackingSteps.map((step, idx) => {
          if (idx <= currentStepIndex) {
            return { ...step, isCompleted: true, isCurrent: false };
          }
          if (idx === nextStepIndex) {
            return { ...step, isCompleted: false, isCurrent: true, timestamp: `Updated today, ${now}` };
          }
          return { ...step, isCompleted: false, isCurrent: false };
        });

        const updatedOrder: Order = {
          ...order,
          status: nextStatus,
          trackingSteps: updatedSteps,
        };

        if (activeTrackingOrder?.id === orderId) {
          setActiveTrackingOrder(updatedOrder);
        }

        return updatedOrder;
      })
    );
  };

  const addReview = (newReviewData: Omit<StoreReview, 'id' | 'date'>) => {
    const review: StoreReview = {
      ...newReviewData,
      id: `rev-${Date.now()}`,
      date: 'Just now',
    };
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        reviews,
        activeCategory,
        searchQuery,
        selectedProduct,
        isCartOpen,
        isCheckoutOpen,
        activeView,
        appliedCoupon,
        activeTrackingOrder,
        setActiveCategory,
        setSearchQuery,
        setSelectedProduct,
        setIsCartOpen,
        setIsCheckoutOpen,
        setActiveView,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        applyCoupon,
        removeCoupon,
        placeOrder,
        setActiveTrackingOrder,
        trackOrderById,
        advanceOrderStep,
        addReview,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartShippingFee,
        cartTotal,
        availableCoupons: AVAILABLE_COUPONS,
        formatINR,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
