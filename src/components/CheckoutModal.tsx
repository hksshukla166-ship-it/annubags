import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CreditCard, 
  QrCode, 
  Smartphone, 
  Building2, 
  Banknote, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  Truck, 
  MapPin, 
  Clock, 
  AlertCircle,
  Copy,
  Check,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';

export const CheckoutModal: React.FC = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    cartSubtotal, 
    cartDiscount, 
    cartShippingFee, 
    cartTotal, 
    placeOrder, 
    formatINR, 
    setActiveView 
  } = useStore();

  // Form states
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('Bhilai');
  const [state, setState] = useState('Chhattisgarh');
  const [pincode, setPincode] = useState('491001');
  const [landmark, setLandmark] = useState('');
  const [deliveryType, setDeliveryType] = useState<'express_bhilai' | 'standard'>('express_bhilai');

  // Payment States
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [upiOption, setUpiOption] = useState<'qr' | 'vpa'>('qr');
  const [vpaId, setVpaId] = useState('');
  
  // Card states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');

  // Netbanking state
  const [selectedBank, setSelectedBank] = useState('sbi');

  // Completed Order storage
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  if (!isCheckoutOpen) return null;

  const validateDetails = () => {
    const errors: Record<string, string> = {};
    if (!customerName.trim()) errors.customerName = 'Name is required';
    if (!customerPhone.trim() || customerPhone.length < 10) errors.customerPhone = 'Valid 10-digit phone number is required';
    if (!streetAddress.trim()) errors.streetAddress = 'Delivery address is required';
    if (!pincode.trim() || pincode.length < 6) errors.pincode = 'Valid 6-digit pincode is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateDetails()) {
      setStep('payment');
    }
  };

  const handleExecutePayment = () => {
    setStep('processing');

    setTimeout(() => {
      const newOrder = placeOrder({
        items: cart,
        subtotal: cartSubtotal,
        discount: cartDiscount,
        shippingFee: cartShippingFee,
        total: cartTotal,
        estimatedDelivery: deliveryType === 'express_bhilai' ? 'Today by 8:00 PM (Bhilai Express)' : 'Within 2 business days',
        paymentMethod,
        paymentId: paymentMethod === 'upi' ? `UPI-${Math.floor(10000000 + Math.random() * 90000000)}@annubag` : paymentMethod === 'card' ? `TXN-CARD-${Date.now().toString().slice(-6)}` : `COD-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName,
        customerPhone,
        customerEmail: customerEmail || `${customerPhone}@customer.annubag.in`,
        shippingAddress: {
          street: streetAddress,
          city,
          state,
          pincode,
          landmark,
        },
        deliveryType,
      });

      setCompletedOrder(newOrder);
      setStep('success');

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ffffff', '#a1a1aa', '#10b981', '#38bdf8']
        });
      } catch (e) {
        console.error(e);
      }
    }, 2200);
  };

  const handleCopyOrderId = () => {
    if (completedOrder) {
      navigator.clipboard.writeText(completedOrder.id);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleTrackNow = () => {
    setIsCheckoutOpen(false);
    setActiveView('tracking');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-700/90 rounded-3xl shadow-2xl overflow-hidden text-left my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                {step === 'details' && '1. Shipping & Customer Details'}
                {step === 'payment' && '2. Secure Payment Gateway'}
                {step === 'processing' && 'Processing Transaction...'}
                {step === 'success' && 'Order Placed Successfully!'}
              </h3>
              <p className="text-xs text-zinc-400">
                {step !== 'success' && 'Annu Bag House Official Store Checkout • Power House Bhilai'}
              </p>
            </div>
          </div>

          {step !== 'processing' && (
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          
          {/* STEP 1: CUSTOMER & SHIPPING DETAILS */}
          {step === 'details' && (
            <form onSubmit={handleProceedToPayment} className="space-y-5">
              
              {/* Delivery Type Switcher */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  Select Delivery Option:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => setDeliveryType('express_bhilai')}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      deliveryType === 'express_bhilai'
                        ? 'bg-zinc-900 border-white text-white shadow-lg'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-emerald-400" />
                        Bhilai Express (Same-Day)
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 bg-emerald-950/80 text-emerald-400 border border-emerald-800 rounded">
                        FASTEST
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Direct courier from Circular Market, Power House store within 3-6 hours.
                    </p>
                  </div>

                  <div
                    onClick={() => setDeliveryType('standard')}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      deliveryType === 'standard'
                        ? 'bg-zinc-900 border-white text-white shadow-lg'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">
                        Standard All-India Express
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Inspected & dispatched via BlueDart / DTDC (1-3 business days).
                    </p>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Deepak Motwani"
                    className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                  />
                  {formErrors.customerName && <p className="text-[11px] text-red-400 mt-1">{formErrors.customerName}</p>}
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">
                    Phone Number (WhatsApp for Tracking) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 9888944131"
                    className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                  />
                  {formErrors.customerPhone && <p className="text-[11px] text-red-400 mt-1">{formErrors.customerPhone}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">
                  Email Address (For Tax Invoice & Receipt)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="e.g. yourname@gmail.com"
                  className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                />
              </div>

              {/* Address Fields */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
                  Delivery Destination:
                </label>

                <div>
                  <input
                    type="text"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Flat / House No., Building Name, Street / Sector (e.g. Sector 6, Civic Centre)"
                    className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                  />
                  {formErrors.streetAddress && <p className="text-[11px] text-red-400 mt-1">{formErrors.streetAddress}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City (e.g. Bhilai)"
                      className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="State (e.g. Chhattisgarh)"
                      className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="Pincode (491001)"
                      className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white font-mono"
                    />
                    {formErrors.pincode && <p className="text-[11px] text-red-400 mt-1">{formErrors.pincode}</p>}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Nearby Landmark (Optional, e.g. Near Power House Station / Nehru Art Gallery)"
                    className="w-full bg-zinc-900 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              {/* Summary and Next Step CTA */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-zinc-400 block">Payable Amount</span>
                  <span className="text-xl font-extrabold text-white font-mono">{formatINR(cartTotal)}</span>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 bg-white text-black font-extrabold text-sm rounded-xl hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-xl shadow-white/10"
                >
                  <span>Select Payment Method</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}

          {/* STEP 2: PAYMENT GATEWAY */}
          {step === 'payment' && (
            <div className="space-y-6">
              
              {/* Payment Methods Tab */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: QrCode, sub: 'GPay, PhonePe, Paytm' },
                  { id: 'card', label: 'Card', icon: CreditCard, sub: 'Visa, Master, RuPay' },
                  { id: 'netbanking', label: 'NetBanking', icon: Building2, sub: 'All Indian Banks' },
                  { id: 'cod', label: 'Cash on Del.', icon: Banknote, sub: 'Pay at Doorstep' },
                ].map((m) => {
                  const Icon = m.icon;
                  const isSelected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-zinc-900 border-white text-white shadow-md ring-1 ring-white/50'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-1.5 ${isSelected ? 'text-white' : 'text-zinc-500'}`} />
                      <div className="font-bold text-xs text-white truncate">{m.label}</div>
                      <div className="text-[10px] text-zinc-500 truncate">{m.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* UPI PAYMENT INTERFACE */}
              {paymentMethod === 'upi' && (
                <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Instant UPI Payment (0% Gateway Fee)
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      Amount: {formatINR(cartTotal)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setUpiOption('qr')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        upiOption === 'qr' ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      Scan QR Code
                    </button>
                    <button
                      onClick={() => setUpiOption('vpa')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        upiOption === 'vpa' ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      Enter UPI ID / VPA
                    </button>
                  </div>

                  {upiOption === 'qr' ? (
                    <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
                      <div className="p-3 bg-white rounded-2xl shadow-xl border border-zinc-200">
                        {/* High-contrast stylized SVG QR code */}
                        <svg className="w-36 h-36" viewBox="0 0 100 100" fill="currentColor">
                          <rect width="100" height="100" fill="white" />
                          <path d="M10 10 h30 v30 h-30 z M15 15 v20 h20 v-20 z M20 20 h10 v10 h-10 z" fill="black" />
                          <path d="M60 10 h30 v30 h-30 z M65 15 v20 h20 v-20 z M70 20 h10 v10 h-10 z" fill="black" />
                          <path d="M10 60 h30 v30 h-30 z M15 65 v20 h20 v-20 z M20 70 h10 v10 h-10 z" fill="black" />
                          <path d="M45 10 h10 v10 h-10 z M45 25 h10 v10 h-10 z M45 40 h10 v10 h-10 z" fill="black" />
                          <path d="M10 45 h10 v10 h-10 z M25 45 h10 v10 h-10 z" fill="black" />
                          <path d="M60 45 h15 v10 h-15 z M80 45 h10 v15 h-10 z M60 60 h10 v20 h-10 z M75 65 h15 v10 h-15 z M75 80 h15 v10 h-15 z" fill="black" />
                          <path d="M45 60 h10 v30 h-10 z" fill="black" />
                        </svg>
                      </div>

                      <div className="space-y-2 text-left">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-800 text-xs font-mono text-zinc-300">
                          <span>UPI ID:</span>
                          <strong className="text-white">annubaghouse.bhilai@okhdfcbank</strong>
                        </div>
                        <p className="text-xs text-zinc-400">
                          Scan using any UPI App: <strong>Google Pay</strong>, <strong>PhonePe</strong>, <strong>Paytm</strong>, or <strong>CRED</strong>.
                        </p>
                        <p className="text-[11px] text-emerald-400 font-medium">
                          ✓ Auto-verifies upon clicking &quot;Complete Payment&quot; below.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 py-2">
                      <label className="text-xs font-semibold text-zinc-300 block">
                        Your UPI ID (Virtual Payment Address)
                      </label>
                      <input
                        type="text"
                        value={vpaId}
                        onChange={(e) => setVpaId(e.target.value)}
                        placeholder="e.g. yourname@okhdfcbank or 9888944131@paytm"
                        className="w-full bg-zinc-950 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 focus:outline-none focus:border-white font-mono"
                      />
                      <p className="text-[11px] text-zinc-500">
                        A payment collect request will be sent to your UPI app.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* CARD PAYMENT INTERFACE */}
              {paymentMethod === 'card' && (
                <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Credit / Debit Card (256-Bit SSL Encrypted)
                    </span>
                    <div className="flex gap-1 text-[10px] text-zinc-400">
                      <span className="px-1.5 py-0.5 bg-zinc-800 rounded font-mono">VISA</span>
                      <span className="px-1.5 py-0.5 bg-zinc-800 rounded font-mono">Mastercard</span>
                      <span className="px-1.5 py-0.5 bg-zinc-800 rounded font-mono">RuPay</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1">Card Number</label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                        placeholder="4532 •••• •••• 8894"
                        className="w-full bg-zinc-950 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 font-mono focus:outline-none focus:border-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-zinc-300 block mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="08/29"
                          className="w-full bg-zinc-950 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 font-mono text-center focus:outline-none focus:border-white"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-zinc-300 block mb-1">CVV / CVC</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          className="w-full bg-zinc-950 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 font-mono text-center focus:outline-none focus:border-white"
                        />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <label className="text-xs font-semibold text-zinc-300 block mb-1">Name on Card</label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="DEEPAK M"
                          className="w-full bg-zinc-950 text-white placeholder-zinc-500 text-sm rounded-xl px-3.5 py-2.5 border border-zinc-700 uppercase focus:outline-none focus:border-white text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* NET BANKING INTERFACE */}
              {paymentMethod === 'netbanking' && (
                <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-4">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    Choose Your Bank:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'sbi', name: 'State Bank of India' },
                      { id: 'hdfc', name: 'HDFC Bank' },
                      { id: 'icici', name: 'ICICI Bank' },
                      { id: 'axis', name: 'Axis Bank' },
                      { id: 'bob', name: 'Bank of Baroda' },
                      { id: 'pnb', name: 'Punjab National Bank' },
                    ].map((bank) => (
                      <button
                        key={bank.id}
                        onClick={() => setSelectedBank(bank.id)}
                        className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-colors ${
                          selectedBank === bank.id
                            ? 'bg-zinc-800 border-white text-white font-bold'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        {bank.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* COD INTERFACE */}
              {paymentMethod === 'cod' && (
                <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <Banknote className="w-5 h-5 text-emerald-400" />
                    <span>Pay Cash on Delivery or Pay at Bhilai Store</span>
                  </div>
                  <p className="text-xs text-zinc-300">
                    Pay securely in cash or via UPI to our delivery rider when you inspect and receive your bag parcel.
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="px-4 py-2.5 text-xs text-zinc-400 hover:text-white"
                >
                  &larr; Back to Address
                </button>

                <button
                  id="execute-payment-btn"
                  onClick={handleExecutePayment}
                  className="px-8 py-3.5 bg-white text-black font-extrabold text-sm rounded-xl hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-2xl shadow-white/10 active:scale-95 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Authorize & Pay {formatINR(cartTotal)}</span>
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: PROCESSING STATE */}
          {step === 'processing' && (
            <div className="py-16 text-center space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="w-20 h-20 rounded-full border-4 border-zinc-800 border-t-white animate-spin"></div>
                <Lock className="w-7 h-7 text-white absolute inset-0 m-auto" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-white">Communicating with Bank Gateway...</h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Verifying 256-bit payment credentials and dispatching order notification to Annu Bag House, Power House, Bhilai.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS CONFIRMATION */}
          {step === 'success' && completedOrder && (
            <div className="space-y-6 text-center">
              
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/60 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Payment Confirmed</span>
                <h3 className="text-2xl font-display font-extrabold text-white">
                  Thank You for Your Order!
                </h3>
                <p className="text-xs text-zinc-400">
                  Your order has been recorded at Annu Bag House (Circular Market, Bhilai).
                </p>
              </div>

              {/* Order ID Box */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-between text-left">
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase font-mono block">Order Tracking ID</span>
                  <span className="font-mono text-lg font-extrabold text-white">{completedOrder.id}</span>
                </div>
                <button
                  onClick={handleCopyOrderId}
                  className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200 rounded-lg flex items-center gap-1.5 border border-zinc-600 transition-colors"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? 'Copied' : 'Copy ID'}</span>
                </button>
              </div>

              {/* Delivery ETA Card */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-left space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-emerald-400" />
                    Courier Service:
                  </span>
                  <strong className="text-white">{completedOrder.courierName}</strong>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    Estimated Delivery:
                  </span>
                  <strong className="text-emerald-400 font-mono">{completedOrder.estimatedDelivery}</strong>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-zinc-400" />
                    Delivery To:
                  </span>
                  <span className="text-zinc-300 truncate max-w-[240px]">{completedOrder.shippingAddress.street}, {completedOrder.shippingAddress.city}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  id="success-track-order-btn"
                  onClick={handleTrackNow}
                  className="w-full py-3.5 px-4 bg-white text-black font-extrabold text-xs sm:text-sm rounded-xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/10"
                >
                  <Truck className="w-4 h-4 text-black" />
                  <span>Track Real-Time Progress</span>
                </button>

                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setActiveView('catalog');
                  }}
                  className="w-full py-3.5 px-4 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm rounded-xl border border-zinc-700 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
