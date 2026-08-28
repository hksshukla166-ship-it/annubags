export interface Product {
  id: string;
  name: string;
  category: 'trolley' | 'handbags' | 'purses' | 'wallets' | 'backpacks' | 'duffel';
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  description: string;
  features: string[];
  material: string;
  dimensions: string;
  capacity?: string;
  weight?: string;
  warranty: string;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  inStock: boolean;
  colors: { name: string; hex: string; imageIndex?: number }[];
  sku: string;
  storeLocationStatus: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export interface OrderStatusStep {
  status: 'confirmed' | 'packed' | 'dispatched' | 'out_for_delivery' | 'delivered';
  title: string;
  description: string;
  location: string;
  timestamp: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: 'confirmed' | 'packed' | 'dispatched' | 'out_for_delivery' | 'delivered';
  estimatedDelivery: string;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  paymentId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  deliveryType: 'standard' | 'express_bhilai';
  trackingSteps: OrderStatusStep[];
  courierName: string;
  trackingNumber: string;
  riderName?: string;
  riderPhone?: string;
}

export interface StoreReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verifiedBuyer: boolean;
  productBought?: string;
  photos?: string[];
}
