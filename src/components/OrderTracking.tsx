import React, { useState } from 'react';
import { 
  Search, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Package, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  FileText, 
  ArrowRight, 
  RotateCcw, 
  Sparkles, 
  ExternalLink, 
  MessageCircle, 
  Printer, 
  ChevronRight, 
  AlertCircle,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import { STORE_METADATA } from '../data/reviews';

export const OrderTracking: React.FC = () => {
  const { 
    orders, 
    activeTrackingOrder, 
    setActiveTrackingOrder, 
    trackOrderById, 
    advanceOrderStep,
    formatINR 
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    const found = trackOrderById(searchQuery);
    if (!found) {
      setSearchError(`No order found matching "${searchQuery}". Please check your Order ID (e.g. ABH-84920) or Phone number.`);
    }
  };

  const currentOrder = activeTrackingOrder || orders[0];

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full text-xs font-bold font-mono">DELIVERED</span>;
      case 'out_for_delivery':
        return <span className="px-3 py-1 bg-sky-500/20 text-sky-400 border border-sky-500/40 rounded-full text-xs font-bold font-mono animate-pulse">OUT FOR DELIVERY</span>;
      case 'dispatched':
        return <span className="px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-full text-xs font-bold font-mono">DISPATCHED</span>;
      case 'packed':
        return <span className="px-3 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/40 rounded-full text-xs font-bold font-mono">PACKED & INSPECTED</span>;
      default:
        return <span className="px-3 py-1 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-full text-xs font-bold font-mono">CONFIRMED</span>;
    }
  };

  return (
    <div id="order-tracking-view" className="py-10 bg-[#09090b] min-h-screen text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>LIVE SATELLITE & HUB TRACKING</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Real-Time Order Tracking
          </h1>
          <p className="text-sm text-zinc-400">
            Track your baggage shipment in real-time from our Circular Market, Power House Bhilai store to your doorstep.
          </p>
        </div>

        {/* Search Bar & Order Switcher */}
        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <input
              id="tracking-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. ABH-84920) or Phone Number"
              className="w-full bg-zinc-900/90 text-white placeholder-zinc-500 text-sm rounded-2xl pl-11 pr-28 py-3.5 border border-zinc-700/80 focus:outline-none focus:border-white shadow-xl"
            />
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors shadow"
            >
              Track
            </button>
          </form>
          {searchError && (
            <p className="text-xs text-red-400 mt-2 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{searchError}</span>
            </p>
          )}

          {/* Quick Select Buttons for Active Orders */}
          {orders.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pt-3 pb-1">
              <span className="text-[11px] text-zinc-500 whitespace-nowrap">Your Orders:</span>
              {orders.map((o) => (
                <button
                  key={o.id}
                  onClick={() => {
                    setActiveTrackingOrder(o);
                    setSearchError('');
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 flex-shrink-0 ${
                    currentOrder?.id === o.id
                      ? 'bg-zinc-800 text-white border border-white font-bold'
                      : 'bg-zinc-950 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  <span>{o.id}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CURRENT ACTIVE TRACKING DETAILS */}
        {currentOrder ? (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Top Status Card */}
            <div className="p-6 rounded-3xl bg-zinc-950/80 border border-zinc-800 shadow-2xl backdrop-blur-md">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-zinc-800">
                
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl sm:text-2xl font-mono font-extrabold text-white">
                      {currentOrder.id}
                    </h2>
                    {getStatusBadge(currentOrder.status)}
                  </div>
                  <p className="text-xs text-zinc-400">
                    Placed on {new Date(currentOrder.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })} • Via {currentOrder.paymentMethod.toUpperCase()}
                  </p>
                </div>

                {/* Simulation Control & Invoice button */}
                <div className="flex items-center gap-3 flex-wrap">
                  {currentOrder.status !== 'delivered' && (
                    <button
                      id="simulate-next-step-btn"
                      onClick={() => advanceOrderStep(currentOrder.id)}
                      className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border border-emerald-800/80 text-xs font-bold transition-all flex items-center gap-2 shadow"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Simulate Next Delivery Step &rarr;</span>
                    </button>
                  )}

                  <button
                    onClick={() => setShowInvoiceModal(true)}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Tax Invoice</span>
                  </button>

                  <a
                    href={`https://wa.me/918889441313?text=Hi%20Annu%20Bag%20House,%20please%20send%20tracking%20update%20for%20order%20${currentOrder.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-400 border border-emerald-800 text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Updates</span>
                  </a>
                </div>

              </div>

              {/* Courier & ETA Quick Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 text-xs">
                <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                  <span className="text-zinc-500 uppercase font-bold text-[10px] block">Courier Partner</span>
                  <span className="font-bold text-white mt-0.5 block truncate">{currentOrder.courierName}</span>
                  <span className="text-[11px] text-zinc-400 font-mono">AWB: {currentOrder.trackingNumber}</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                  <span className="text-zinc-500 uppercase font-bold text-[10px] block">Estimated Delivery</span>
                  <span className="font-bold text-emerald-400 mt-0.5 block font-mono text-sm">{currentOrder.estimatedDelivery}</span>
                  <span className="text-[11px] text-zinc-400">Insured Hand-to-Hand Delivery</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                  <span className="text-zinc-500 uppercase font-bold text-[10px] block">Recipient</span>
                  <span className="font-bold text-white mt-0.5 block truncate">{currentOrder.customerName}</span>
                  <span className="text-[11px] text-zinc-400">{currentOrder.customerPhone}</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                  <span className="text-zinc-500 uppercase font-bold text-[10px] block">Delivery Location</span>
                  <span className="font-bold text-white mt-0.5 block truncate">{currentOrder.shippingAddress.street}</span>
                  <span className="text-[11px] text-zinc-400">{currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.pincode}</span>
                </div>
              </div>
            </div>

            {/* Visual Step-by-Step Pipeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Timeline Section (8 cols) */}
              <div className="lg:col-span-8 p-6 rounded-3xl bg-zinc-950/80 border border-zinc-800 space-y-6">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-zinc-400" />
                  <span>Real-Time Checkpoint Log</span>
                </h3>

                <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-zinc-800">
                  {currentOrder.trackingSteps.map((step, idx) => (
                    <div key={idx} className="relative group">
                      {/* Status Dot */}
                      <div
                        className={`absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                          step.isCompleted
                            ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                            : step.isCurrent
                            ? 'bg-white text-black ring-4 ring-white/20 animate-pulse'
                            : 'bg-zinc-900 border border-zinc-700 text-zinc-600'
                        }`}
                      >
                        {step.isCompleted ? (
                          <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                        ) : step.isCurrent ? (
                          <span className="w-2 h-2 rounded-full bg-black"></span>
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
                        )}
                      </div>

                      {/* Content Card */}
                      <div
                        className={`p-4 rounded-2xl border transition-all ${
                          step.isCurrent
                            ? 'bg-zinc-900 border-zinc-600 text-white shadow-xl'
                            : step.isCompleted
                            ? 'bg-zinc-950/90 border-zinc-800/80 text-zinc-300'
                            : 'bg-zinc-950/40 border-zinc-900 text-zinc-500'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h4 className={`text-sm font-bold ${step.isCurrent ? 'text-white' : step.isCompleted ? 'text-zinc-200' : 'text-zinc-500'}`}>
                            {step.title}
                          </h4>
                          <span className="text-xs font-mono text-zinc-400">{step.timestamp}</span>
                        </div>
                        <p className="text-xs mt-1 text-zinc-400">{step.description}</p>
                        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 mt-2">
                          <MapPin className="w-3 h-3 text-zinc-400" />
                          <span>{step.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Rider Card if Out for delivery */}
                {(currentOrder.status === 'out_for_delivery' || currentOrder.status === 'delivered') && currentOrder.riderName && (
                  <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-700 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm">
                        🚚
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-400 uppercase font-bold block">Assigned Delivery Partner</span>
                        <h4 className="text-sm font-bold text-white">{currentOrder.riderName}</h4>
                        <span className="text-xs text-zinc-400">Power House Bhilai Local Delivery Team</span>
                      </div>
                    </div>

                    <a
                      href={`tel:${currentOrder.riderPhone?.replace(/\s/g, '') || STORE_METADATA.phone.replace(/\s/g, '')}`}
                      className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-zinc-200 transition-colors flex items-center gap-1.5 shadow"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Rider</span>
                    </a>
                  </div>
                )}

              </div>

              {/* Right Order Summary & Interactive Map View (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Visual Map Representation */}
                <div className="p-5 rounded-3xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    Bhilai Route Coordinates
                  </span>
                  
                  <div className="relative aspect-[4/3] rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden flex flex-col justify-between p-4">
                    {/* Simulated vector map background */}
                    <div className="absolute inset-0 bg-dot-pattern opacity-40"></div>
                    <svg className="absolute inset-0 w-full h-full stroke-zinc-700 stroke-2 fill-none">
                      <path d="M 40 120 Q 120 40 220 80 T 320 60" strokeDasharray="4 4" className="animate-pulse" />
                    </svg>

                    {/* Origin Pin */}
                    <div className="relative z-10 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs shadow-lg">
                        AB
                      </div>
                      <div className="bg-black/90 px-2 py-1 rounded border border-zinc-800 text-[10px] text-zinc-300">
                        <strong>Store Hub:</strong> Circular Market, Bhilai
                      </div>
                    </div>

                    {/* Destination Pin */}
                    <div className="relative z-10 flex items-center gap-2 self-end">
                      <div className="bg-black/90 px-2 py-1 rounded border border-zinc-800 text-[10px] text-zinc-300 text-right">
                        <strong>Your Destination:</strong> {currentOrder.shippingAddress.city}
                      </div>
                      <div className="w-7 h-7 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold text-xs shadow-lg shadow-emerald-500/30 animate-bounce">
                        📍
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-400">
                    Dispatched from Annu Bag House flagship store, Power House, Circular Market, Bhilai, CG 491001.
                  </p>
                </div>

                {/* Items in this Order */}
                <div className="p-5 rounded-3xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    Shipment Contents ({currentOrder.items.length})
                  </span>

                  <div className="space-y-3 divide-y divide-zinc-800/60">
                    {currentOrder.items.map((item, idx) => (
                      <div key={idx} className="pt-3 first:pt-0 flex items-center gap-3">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-xl object-cover bg-zinc-900 border border-zinc-800"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-xs font-bold text-white truncate">{item.product.name}</h5>
                          <p className="text-[11px] text-zinc-400">
                            Qty: {item.quantity} • Color: {item.selectedColor}
                          </p>
                          <span className="text-xs font-bold text-white">
                            {formatINR(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-zinc-800 flex justify-between text-xs font-bold text-white">
                    <span>Total Paid</span>
                    <span className="font-mono text-sm">{formatINR(currentOrder.total)}</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        ) : (
          <div className="py-20 text-center rounded-3xl bg-zinc-950/60 border border-zinc-800 space-y-3">
            <Truck className="w-12 h-12 text-zinc-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No active order to track</h3>
            <p className="text-xs text-zinc-400">Enter an order ID above or select a product from our catalog.</p>
          </div>
        )}

        {/* INVOICE MODAL / RECEIPT POPUP */}
        {showInvoiceModal && currentOrder && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-700 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-left space-y-6">
              
              <div className="flex justify-between items-start border-b border-zinc-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-display font-extrabold uppercase text-white">
                      ANNU BAG HOUSE
                    </span>
                    <span className="text-[10px] bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded font-mono">
                      TAX INVOICE
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    {STORE_METADATA.address}
                  </p>
                  <p className="text-xs text-zinc-400">
                    Phone: {STORE_METADATA.phone} • GSTIN: 22AABCU9841K1ZP
                  </p>
                </div>
                <button
                  onClick={() => setShowInvoiceModal(false)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Invoice Metadata */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-zinc-500 block">Invoice Number:</span>
                  <span className="font-mono font-bold text-white">INV-{currentOrder.id}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">Order Date:</span>
                  <span className="font-medium text-white">{new Date(currentOrder.date).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">Payment Mode:</span>
                  <span className="font-mono uppercase font-bold text-emerald-400">{currentOrder.paymentMethod}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-zinc-500 block">Billed & Shipped To:</span>
                  <span className="font-bold text-white block">{currentOrder.customerName}</span>
                  <span className="text-zinc-400">{currentOrder.shippingAddress.street}, {currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.pincode}</span>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-zinc-800 rounded-2xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-zinc-900 text-zinc-400 uppercase font-mono text-[10px]">
                    <tr>
                      <th className="p-3">Item Description</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Price</th>
                      <th className="p-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {currentOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-3">
                          <strong className="text-white block">{item.product.name}</strong>
                          <span className="text-[10px] text-zinc-400">Color: {item.selectedColor} • SKU: {item.product.sku}</span>
                        </td>
                        <td className="p-3 text-center font-mono">{item.quantity}</td>
                        <td className="p-3 text-right font-mono">{formatINR(item.product.price)}</td>
                        <td className="p-3 text-right font-mono font-bold text-white">{formatINR(item.product.price * item.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Total Calculation */}
              <div className="space-y-1.5 text-xs text-right max-w-xs ml-auto">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal:</span>
                  <span className="font-mono text-white">{formatINR(currentOrder.subtotal)}</span>
                </div>
                {currentOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount Applied:</span>
                    <span className="font-mono">-{formatINR(currentOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping Fee:</span>
                  <span className="font-mono text-white">{currentOrder.shippingFee === 0 ? 'FREE' : formatINR(currentOrder.shippingFee)}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-zinc-800">
                  <span>Grand Total (INR):</span>
                  <span className="font-mono text-base">{formatINR(currentOrder.total)}</span>
                </div>
              </div>

              {/* Print CTA */}
              <div className="pt-4 border-t border-zinc-800 flex justify-end gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt / PDF</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
