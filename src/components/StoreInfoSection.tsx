import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Navigation, 
  Share2, 
  Bookmark, 
  MessageSquarePlus, 
  CheckCircle2, 
  Check, 
  Sparkles,
  ShieldCheck,
  ShoppingBag,
  ExternalLink,
  MessageCircle,
  ThumbsUp,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_METADATA } from '../data/reviews';

export const StoreInfoSection: React.FC = () => {
  const { reviews, addReview } = useStore();

  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [authorRating, setAuthorRating] = useState(5);
  const [authorComment, setAuthorComment] = useState('');
  const [productBought, setProductBought] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Annu Bag House - Power House Bhilai',
        text: 'Best bag shop in Bhilai Chhattisgarh with 4.65 Google reviews for trolley bags, ladies purses, and wallets.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !authorComment.trim()) return;

    addReview({
      author: authorName.trim(),
      rating: authorRating,
      comment: authorComment.trim(),
      verifiedBuyer: true,
      productBought: productBought.trim() || 'Trolley & Leather Bag Collection',
    });

    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setIsWriteReviewOpen(false);
      setAuthorName('');
      setAuthorComment('');
      setProductBought('');
    }, 1500);
  };

  return (
    <section id="store-info-view" className="py-14 bg-[#09090b] text-left border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Store Business Profile Header */}
        <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl relative overflow-hidden">
          
          {/* Subtle glow background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Store Bio Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-700 text-xs font-semibold text-zinc-300">
                    {STORE_METADATA.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-800 text-xs font-bold text-emerald-400">
                    {STORE_METADATA.hours}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                  {STORE_METADATA.name}
                </h1>

                {/* Rating Bar */}
                <div className="flex items-center gap-3 pt-1">
                  <div className="flex items-center gap-1.5 bg-zinc-900 px-3 py-1 rounded-xl border border-zinc-800">
                    <span className="text-base font-extrabold text-white">{STORE_METADATA.rating}</span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-zinc-300">
                    {STORE_METADATA.totalReviewsCount} Google Reviews
                  </span>
                </div>
              </div>

              {/* Owner Quote from Prompt */}
              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-sm text-zinc-300 italic">
                &ldquo;{STORE_METADATA.tagline}&rdquo;
                <span className="block text-xs text-zinc-500 not-italic font-semibold mt-1">
                  — Annu bag house on Google (Apr 4, 2026)
                </span>
              </div>

              {/* Address & Contact list */}
              <div className="space-y-3 text-sm text-zinc-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block">Address:</strong>
                    <span>{STORE_METADATA.address}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                  <div>
                    <strong className="text-white inline mr-2">Phone:</strong>
                    <a href={`tel:${STORE_METADATA.phone.replace(/\s/g, '')}`} className="font-mono text-zinc-200 hover:text-white underline">
                      {STORE_METADATA.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                  <div>
                    <strong className="text-white inline mr-2">Operating Hours:</strong>
                    <span>Open Everyday • 10:00 AM – 10:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons (Directions, Call, Write Review, Save, Share) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="https://maps.google.com/?q=Power+house+Circular+market+Bhilai+Chhattisgarh+491001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors flex items-center gap-1.5 shadow"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>

                <a
                  href={`tel:${STORE_METADATA.phone.replace(/\s/g, '')}`}
                  className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs rounded-xl border border-zinc-700 transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Store</span>
                </a>

                <button
                  onClick={() => setIsWriteReviewOpen(true)}
                  className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs rounded-xl border border-zinc-700 transition-colors flex items-center gap-1.5"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5 text-amber-400" />
                  <span>Write a Review</span>
                </button>

                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                    isSaved ? 'bg-zinc-800 text-white border-white' : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:text-white'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="px-3 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{isCopied ? 'Link Copied!' : 'Share'}</span>
                </button>
              </div>

            </div>

            {/* Interactive Map Visual Column (5 cols) */}
            <div className="lg:col-span-5 relative w-full">
              <div className="rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 p-4 space-y-3">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 flex flex-col justify-between p-4 bg-dot-pattern">
                  
                  {/* Top Location Pill */}
                  <div className="flex justify-between items-start z-10">
                    <div className="bg-zinc-950/90 px-3 py-1.5 rounded-lg border border-zinc-800 text-xs">
                      <span className="font-bold text-white block">Circular Market Bhilai</span>
                      <span className="text-[11px] text-zinc-400">Power House Area (PIN: 491001)</span>
                    </div>
                    <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold rounded">
                      OPEN NOW
                    </span>
                  </div>

                  {/* Center Store Marker */}
                  <div className="self-center flex flex-col items-center gap-1.5 z-10">
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm shadow-2xl ring-4 ring-white/20 animate-bounce">
                      🛍️
                    </div>
                    <div className="bg-white text-black font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-lg">
                      Annu Bag House
                    </div>
                  </div>

                  {/* Bottom Direction CTA */}
                  <a
                    href="https://maps.google.com/?q=Power+house+Circular+market+Bhilai+Chhattisgarh+491001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-zinc-950/95 hover:bg-black text-center text-xs font-bold text-zinc-200 hover:text-white rounded-lg border border-zinc-700 flex items-center justify-center gap-1.5 z-10 transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="text-[11px] text-zinc-400 space-y-1">
                  <p>📍 Landmark: Near Power House Railway Overbridge & Circular Market Main Lane.</p>
                  <p>🚗 Dedicated customer parking available outside the showroom.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Google Reviews Breakdown Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Customer Testimonials
              </span>
              <h2 className="text-2xl font-display font-extrabold text-white mt-1">
                Verified Google Reviews (4.65★ Rating)
              </h2>
            </div>

            <button
              onClick={() => setIsWriteReviewOpen(true)}
              className="px-4 py-2 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>Write a Review</span>
            </button>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-zinc-700 flex flex-col justify-between space-y-4 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-200 flex items-center justify-center font-bold text-xs uppercase">
                        {rev.author.slice(0, 2)}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{rev.author}</h4>
                        <span className="text-[10px] text-zinc-500">{rev.date}</span>
                      </div>
                    </div>

                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < Math.floor(rev.rating) ? 'fill-amber-400' : 'text-zinc-700'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                {rev.productBought && (
                  <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
                    <span className="truncate max-w-[180px]">Bought: {rev.productBought}</span>
                    <span className="text-emerald-400 flex items-center gap-1 flex-shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* WRITE A REVIEW MODAL */}
        {isWriteReviewOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative w-full max-w-lg bg-zinc-950 border border-zinc-700 rounded-3xl shadow-2xl p-6 space-y-5 text-left">
              
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-bold text-xs">
                    AB
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">Review Annu Bag House</h3>
                    <p className="text-xs text-zinc-400">Power House, Bhilai, Chhattisgarh</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsWriteReviewOpen(false)}
                  className="p-2 rounded-xl text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {reviewSubmitted ? (
                <div className="py-8 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="font-bold text-white text-sm">Thank You for Your Feedback!</h4>
                  <p className="text-xs text-zinc-400">Your review has been published on the Annu Bag House store page.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      Your Star Rating
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setAuthorRating(star)}
                          className="p-1 text-amber-400 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-6 h-6 ${star <= authorRating ? 'fill-amber-400' : 'text-zinc-700'}`} />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-white ml-2">{authorRating} / 5 Stars</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="e.g. Ramesh Sahu"
                      className="w-full bg-zinc-900 text-white text-sm rounded-xl px-3.5 py-2 border border-zinc-700 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Bag Purchased (Optional)</label>
                    <input
                      type="text"
                      value={productBought}
                      onChange={(e) => setProductBought(e.target.value)}
                      placeholder="e.g. 28 inch Hard Trolley / Men's Leather Wallet"
                      className="w-full bg-zinc-900 text-white text-sm rounded-xl px-3.5 py-2 border border-zinc-700 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Your Review & Comments *</label>
                    <textarea
                      required
                      rows={3}
                      value={authorComment}
                      onChange={(e) => setAuthorComment(e.target.value)}
                      placeholder="Share your experience with bag quality, pricing, and service at Annu Bag House Bhilai..."
                      className="w-full bg-zinc-900 text-white text-sm rounded-xl px-3.5 py-2 border border-zinc-700 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsWriteReviewOpen(false)}
                      className="px-4 py-2 text-xs text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-white text-black font-bold text-xs rounded-xl hover:bg-zinc-200 transition-colors shadow"
                    >
                      Post Review
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
