/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, RefObject } from 'react';
import { Search, Flame, Sparkles, Plus, Minus, Check, Heart, HelpCircle, CornerDownRight } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, variant?: string) => void;
  onRemoveFromCart: (item: MenuItem, variant?: string) => void;
  cart: CartItem[];
  menuRef: RefObject<HTMLDivElement | null>;
}

export default function MenuSection({ onAddToCart, onRemoveFromCart, cart, menuRef }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Track selected pricing option/variant for each item that has multiple prices
  // keyed by: menuItemId -> selectedVariantName (e.g., 'k1' -> 'Half')
  const [selectedVariants, setSelectedVariants] = useState<{ [itemId: string]: string }>(() => {
    const defaults: { [itemId: string]: string } = {};
    MENU_ITEMS.forEach(item => {
      if (item.prices) {
        defaults[item.id] = Object.keys(item.prices)[0];
      }
    });
    return defaults;
  });

  const handleVariantChange = (itemId: string, variant: string) => {
    setSelectedVariants(prev => ({
      ...prev,
      [itemId]: variant
    }));
  };

  // Unique list of categories in MENU_ITEMS plus helper categories
  const categories = [
    'All',
    'Chef Specials',
    'Karhai',
    'Handi',
    'Bar B.Q',
    'Rolls',
    'Burger',
    'Sandwich',
    'Broast',
    'Chinese',
    'Rice',
    'Pasta',
    'Combos & Deals',
    'Starter',
    'Naan',
    'Salad',
    'Beverages'
  ];

  // Map icons dynamically to categories for a premium look
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'All': return '🍽️';
      case 'Chef Specials': return '🌟';
      case 'Karhai': return '🍲';
      case 'Handi': return '🏺';
      case 'Bar B.Q': return '🍢';
      case 'Rolls': return '🌯';
      case 'Burger': return '🍔';
      case 'Sandwich': return '🥪';
      case 'Broast': return '🍗';
      case 'Chinese': return '🥢';
      case 'Rice': return '🍚';
      case 'Pasta': return '🍝';
      case 'Combos & Deals': return '🍱';
      case 'Starter': return '🥣';
      case 'Naan': return '🫓';
      case 'Salad': return '🥗';
      case 'Beverages': return '🥤';
      default: return '🍔';
    }
  };

  // Filter menu items logic
  const filteredItems = MENU_ITEMS.filter(item => {
    // 1. Search Query Match
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // 2. Category Match
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Chef Specials') return item.isChefSpecial === true;
    
    return item.category === selectedCategory;
  });

  // Check how many of this item + variant are currently in the cart
  const getCartQuantity = (itemId: string, selectedVariant?: string) => {
    const cartItemId = selectedVariant ? `${itemId}-${selectedVariant}` : itemId;
    const found = cart.find(c => c.id === cartItemId);
    return found ? found.quantity : 0;
  };

  // Popular search phrases
  const popularSearches = ['Zinger', 'Bihari Boti', 'Karhai', 'Makhni Handi', 'Midnight', 'Combo'];

  return (
    <div className="bg-bg-brown text-stone-100 py-16 sm:py-24 border-t border-gold/10" id="menu" ref={menuRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-bold tracking-widest text-gold uppercase mb-2">
            Haider's Royal Treat
          </p>
          <h2 className="text-3xl font-black sm:text-4xl text-white tracking-tight uppercase">
            Browse Our <span className="text-gold font-serif">Legendary Menu</span>
          </h2>
          <div className="w-24 h-1 bg-gold/80 mx-auto mt-4 rounded-full"></div>
          <p className="text-sm text-stone-300 mt-4 leading-relaxed">
            Every dish is cooked fresh to order by our master chefs. Choose from authentic slow-cooked charcoal BBQ, thick butter-gravy karhais, or loaded fast food. Select sizes, customize, and add to your cart immediately.
          </p>
        </div>

        {/* Search Bar Panel */}
        <div className="bg-card-brown border border-gold/15 rounded-2xl p-6 mb-8 max-w-4xl mx-auto shadow-xl">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-stone-400">
              <Search size={20} className="text-gold" />
            </span>
            <input
              type="text"
              placeholder="Search for Karhai, Tikka, Zinger, Roll or Noodles..."
              className="w-full bg-bg-brown text-stone-100 placeholder-stone-500 rounded-xl pl-12 pr-4 py-4 text-sm border border-gold/20 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* Quick Search Tags */}
          <div className="flex flex-wrap items-center gap-2 mt-4 text-xs">
            <span className="text-stone-400 font-medium">Popular:</span>
            {popularSearches.map(term => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="bg-bg-brown text-stone-300 hover:text-gold hover:border-gold/40 px-2.5 py-1 rounded-md border border-stone-800 transition-colors cursor-pointer focus:outline-none"
              >
                {term}
              </button>
            ))}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-red-400 hover:text-red-300 ml-auto font-medium cursor-pointer focus:outline-none"
              >
                Clear Search
              </button>
            )}
          </div>
        </div>

        {/* Elegant Category Swiper (Scrollable Badges) */}
        <div className="mb-10 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="text-sm font-bold text-gold uppercase tracking-wider flex items-center gap-2">
              <Flame size={14} className="text-gold" /> Filter by Category
            </span>
            <span className="text-xs text-stone-400">{categories.length} sections found</span>
          </div>

          {/* Swipe-enabled Horizontal Badge container */}
          <div className="flex select-none gap-2 pb-3 overflow-x-auto scrollbar-thin scrollbar-thumb-gold/20 scrollbar-track-transparent">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    // scroll menu title into view easily if viewport shifted
                  }}
                  className={`flex items-center gap-2 shrink-0 px-5 py-3.5 rounded-xl font-bold text-xs uppercase cursor-pointer tracking-wider border transition-all duration-200 focus:outline-none ${
                    isActive
                      ? 'bg-gold text-bg-brown border-gold shadow-md shadow-gold/30 scale-[1.03]'
                      : 'bg-card-brown text-stone-300 border-gold/15 hover:border-gold/40 hover:text-white'
                  }`}
                >
                  <span className="text-sm">{getCategoryIcon(category)}</span>
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CHEF'S SPECIAL HIGH-CONVERSION BANNER IN ALL TAB */}
        {selectedCategory === 'All' && !searchQuery && (
          <div className="mb-12 bg-gradient-to-r from-gold/5 via-card-brown to-gold/5 border border-gold/20 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-2xl" id="specials">
            <div className="shrink-0 bg-gold-light p-4 rounded-full border border-gold/30">
              <Sparkles className="text-gold w-12 h-12" />
            </div>
            <div>
              <span className="bg-gold text-bg-brown px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-1.5 inline-block">
                CHEF'S SIGNATURE GRAILS
              </span>
              <h3 className="text-xl font-black text-white uppercase tracking-tight sm:text-2xl font-serif">
                CRAVING THE TRADITIONAL ROOFTOP SPARK?
              </h3>
              <p className="text-stone-300 text-sm mt-1 mb-3 leading-relaxed max-w-2xl">
                Try the legendary <strong className="text-gold">Chicken Makhni Handi</strong> cooked in raw butter, or select our signature BBQ botis. Filter using the chef specials button to view the ultimate list of custom masterpieces.
              </p>
              <button
                onClick={() => setSelectedCategory('Chef Specials')}
                className="bg-bg-brown hover:bg-[#322017] text-gold border border-gold/30 px-4 py-2 text-xs font-bold rounded-xl transition-all hover:scale-105 focus:outline-none cursor-pointer"
              >
                VIEW CHEF SPECIALS ONLY →
              </button>
            </div>
          </div>
        )}

        {/* Menu Grid Results */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-card-brown rounded-2xl border border-dashed border-gold/20 p-8 max-w-md mx-auto">
            <p className="text-stone-400 text-lg font-bold mb-2">No matching items found</p>
            <p className="text-xs text-stone-500">We couldn't find any dish named "{searchQuery}". Check spelling or try selecting "All" categories above.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 px-4 py-2 bg-gold text-bg-brown font-bold text-xs rounded-lg cursor-pointer focus:outline-none"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="menu_items_grid">
            {filteredItems.map((item) => {
              const hasPricesObj = item.prices !== undefined;
              const activeVariant = selectedVariants[item.id] || '';
              
              // Determine active displaying price
              const currentPrice = hasPricesObj && item.prices
                ? item.prices[activeVariant]
                : item.price;

              const inCartQty = getCartQuantity(item.id, hasPricesObj ? activeVariant : undefined);

              return (
                <div
                  key={`${item.id}-${activeVariant}`}
                  className="bg-card-brown rounded-2xl border border-gold/15 hover:border-gold/35 transition-all duration-300 overflow-hidden flex flex-col shadow-lg hover:shadow-gold/5 hover:-translate-y-1 group"
                  id={`item_card_${item.id}`}
                >
                  
                  {/* Card Content Outer Header */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <span className="text-[10px] font-bold tracking-widest text-[#facc15] bg-bg-brown px-2.5 py-1 rounded-md border border-gold/10 uppercase">
                          {item.category}
                        </span>
                        
                        {item.isChefSpecial && (
                          <span className="flex items-center gap-1.5 text-[9px] font-black tracking-widest text-bg-brown bg-gold px-2.5 py-1 rounded-md uppercase animate-bounce">
                            <Sparkles size={10} className="fill-bg-brown" />
                            <span>CHEF'S SPECIAL</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-extrabold text-white uppercase group-hover:text-gold transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                      
                      <p className="text-xs text-stone-300 mt-2 line-clamp-3 leading-relaxed min-h-[48px]">
                        {item.description || "A masterfully seasoned, freshly cooked house tradition prepared daily using our premium local herbs."}
                      </p>
                    </div>

                    {/* Size Varieties Multi-Price selection options */}
                    {hasPricesObj && item.prices && (
                      <div className="mt-4 pt-3 border-t border-gold/10">
                        <span className="text-[10px] text-stone-400 uppercase tracking-widest block mb-2 font-semibold">
                          SELECT OPTION / SIZE:
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                          {Object.keys(item.prices).map((variantName) => {
                            const isSelected = activeVariant === variantName;
                            return (
                              <button
                                key={variantName}
                                onClick={() => handleVariantChange(item.id, variantName)}
                                className={`text-[11px] font-bold px-2 py-1.5 rounded-lg border text-center transition-all cursor-pointer focus:outline-none ${
                                  isSelected
                                    ? 'bg-gold text-bg-brown border-gold shadow-sm font-extrabold scale-[1.02]'
                                    : 'bg-bg-brown text-stone-300 border-stone-800 hover:border-gold/35 hover:text-white'
                                }`}
                              >
                                {variantName}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pricing and Add-to-Cart Panel Footer */}
                  <div className="bg-[#1f110a] px-5 py-4 border-t border-gold/10 mt-auto flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 block uppercase tracking-wider">
                        {hasPricesObj ? `${activeVariant} Price` : 'Total Price'}
                      </span>
                      <span className="text-lg font-black text-gold flex items-baseline">
                        <span className="text-xs font-bold mr-0.5">Rs.</span>
                        <span>{currentPrice.toLocaleString()}</span>
                      </span>
                    </div>

                    {/* Quantity control / Add to Cart action button */}
                    {inCartQty > 0 ? (
                      <div className="flex items-center bg-bg-brown border border-gold/30 rounded-xl overflow-hidden p-1">
                        <button
                          onClick={() => onRemoveFromCart(item, hasPricesObj ? activeVariant : undefined)}
                          className="p-2 text-gold hover:bg-card-brown rounded-lg transition-colors cursor-pointer focus:outline-none"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-xs font-black text-white px-3 min-w-[24px] text-center">
                          {inCartQty}
                        </span>
                        <button
                          onClick={() => onAddToCart(item, hasPricesObj ? activeVariant : undefined)}
                          className="p-2 text-gold hover:bg-card-brown rounded-lg transition-colors cursor-pointer focus:outline-none"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => onAddToCart(item, hasPricesObj ? activeVariant : undefined)}
                        className="inline-flex items-center gap-1.5 bg-gold hover:opacity-95 text-bg-brown px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider shadow hover:shadow-md transition-all cursor-pointer focus:outline-none"
                      >
                        <Plus size={12} className="stroke-[3]" />
                        <span>ADD TO CART</span>
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
