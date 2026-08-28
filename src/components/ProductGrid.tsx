import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Luggage, 
  ShoppingBag, 
  Sparkle, 
  CreditCard, 
  Briefcase, 
  Package, 
  Filter, 
  ArrowUpDown, 
  SlidersHorizontal,
  X,
  Search
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { ProductCard } from './ProductCard';

export const ProductGrid: React.FC = () => {
  const { 
    products, 
    activeCategory, 
    setActiveCategory, 
    searchQuery, 
    setSearchQuery 
  } = useStore();

  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under1000' | '1000to2500' | 'above2500'>('all');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Luggage': return <Luggage className="w-4 h-4" />;
      case 'ShoppingBag': return <ShoppingBag className="w-4 h-4" />;
      case 'Sparkle': return <Sparkle className="w-4 h-4" />;
      case 'CreditCard': return <CreditCard className="w-4 h-4" />;
      case 'Briefcase': return <Briefcase className="w-4 h-4" />;
      case 'Package': return <Package className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches = 
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.material.toLowerCase().includes(q) ||
          product.sku.toLowerCase().includes(q);
        if (!matches) return false;
      }
      // Price range
      if (priceFilter === 'under1000' && product.price >= 1000) return false;
      if (priceFilter === '1000to2500' && (product.price < 1000 || product.price > 2500)) return false;
      if (priceFilter === 'above2500' && product.price <= 2500) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: Bestsellers first
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
    });
  }, [products, activeCategory, searchQuery, priceFilter, sortBy]);

  return (
    <section id="bag-catalog-section" className="py-12 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Annu Bag House Bhilai Showroom
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-1">
              Curated Bag & Luggage Collection
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              All types of trolley bags, handbags, ladies purses, men&apos;s wallets & travel rucksacks.
            </p>
          </div>

          {/* Quick Filter Counters */}
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">
              Showing <strong className="text-white">{filteredProducts.length}</strong> items
            </span>
          </div>
        </div>

        {/* Category Filter Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black shadow-lg shadow-white/5 scale-[1.02]'
                    : 'bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Controls Bar: Price Filter & Sorting */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-zinc-950/80 rounded-2xl border border-zinc-800/90 text-left">
          
          {/* Price Range Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-medium text-zinc-400 flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
              <span>Price:</span>
            </span>
            {[
              { id: 'all', label: 'All' },
              { id: 'under1000', label: 'Under ₹1,000' },
              { id: '1000to2500', label: '₹1,000 - ₹2,500' },
              { id: 'above2500', label: 'Above ₹2,500' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setPriceFilter(p.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  priceFilter === p.id
                    ? 'bg-zinc-800 text-white font-bold border border-zinc-600'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs font-medium text-zinc-400 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
              <span>Sort:</span>
            </span>
            <select
              id="product-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-zinc-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-zinc-700/80 focus:outline-none focus:border-white"
            >
              <option value="featured">Featured & Bestsellers</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Customer Rating (Highest)</option>
            </select>
          </div>

        </div>

        {/* Active Filters Bar if any applied */}
        {(searchQuery || priceFilter !== 'all' || activeCategory !== 'all') && (
          <div className="flex items-center gap-2 flex-wrap text-xs">
            <span className="text-zinc-400">Active filters:</span>
            {activeCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-200 border border-zinc-700">
                <span>Category: {CATEGORIES.find(c => c.id === activeCategory)?.name}</span>
                <button onClick={() => setActiveCategory('all')} className="text-zinc-400 hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-200 border border-zinc-700">
                <span>Search: &ldquo;{searchQuery}&rdquo;</span>
                <button onClick={() => setSearchQuery('')} className="text-zinc-400 hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {priceFilter !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-200 border border-zinc-700">
                <span>Price Filter Active</span>
                <button onClick={() => setPriceFilter('all')} className="text-zinc-400 hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setPriceFilter('all');
              }}
              className="text-xs text-zinc-400 hover:text-white underline ml-2"
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center rounded-3xl bg-zinc-950/60 border border-zinc-800 space-y-4">
            <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-400">
              <Search className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">No matching bags found</h3>
              <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                We couldn&apos;t find any items matching your selected filters or search query.
              </p>
            </div>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setPriceFilter('all');
              }}
              className="px-4 py-2 bg-white text-black font-semibold text-xs rounded-xl hover:bg-zinc-200 transition-colors"
            >
              Reset Filters & Show All
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
