/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { 
  Flame, 
  Clock, 
  MapPin, 
  Utensils, 
  Sparkles, 
  ThumbsUp, 
  TrendingUp, 
  ShoppingCart, 
  Gift, 
  CheckCircle,
  Phone,
  ArrowRight,
  Star
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import RooftopSection from './components/RooftopSection';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';

import { MenuItem, CartItem } from './types';
import { MENU_ITEMS, RESTAURANT_INFO } from './data';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [userRating, setUserRating] = useState<number>(5);
  const [ratingSubmitted, setRatingSubmitted] = useState<boolean>(false);
  const [showStickyBottomCart, setShowStickyBottomCart] = useState<boolean>(false);

  const menuRef = useRef<HTMLDivElement | null>(null);

  // Monitor cart and scroll events to trigger beautiful high-conversion sticky bars
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400 && cart.length > 0) {
        setShowStickyBottomCart(true);
      } else {
        setShowStickyBottomCart(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [cart]);

  // Addition of items to cart
  const handleAddToCart = (item: MenuItem, variant?: string) => {
    const cartItemId = variant ? `${item.id}-${variant}` : item.id;
    
    // Obtain active item price based on selected size variant
    const activePrice = variant && item.prices
      ? item.prices[variant]
      : item.price;

    setCart(prevCart => {
      const idx = prevCart.findIndex(c => c.id === cartItemId);
      if (idx > -1) {
        // Increment quantity
        const updated = [...prevCart];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + 1
        };
        return updated;
      } else {
        // Add new
        return [
          ...prevCart,
          {
            id: cartItemId,
            menuItem: item,
            selectedVariantValue: variant,
            price: activePrice,
            quantity: 1
          }
        ];
      }
    });
  };

  // Removal/Decrease of items from cart
  const handleRemoveFromCart = (item: MenuItem, variant?: string) => {
    const cartItemId = variant ? `${item.id}-${variant}` : item.id;

    setCart(prevCart => {
      const idx = prevCart.findIndex(c => c.id === cartItemId);
      if (idx > -1) {
        const target = prevCart[idx];
        if (target.quantity > 1) {
          // Decrement quantity
          const updated = [...prevCart];
          updated[idx] = {
            ...updated[idx],
            quantity: target.quantity - 1
          };
          return updated;
        } else {
          // Exclude entirely
          return prevCart.filter(c => c.id !== cartItemId);
        }
      }
      return prevCart;
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Safe navigation scroll mechanism
  const handleScrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreMenu = () => {
    if (menuRef.current) {
      menuRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const totalCartItemsCount = cart.reduce((acc, c) => acc + c.quantity, 0);
  const totalCartValue = cart.reduce((acc, c) => acc + (c.price * c.quantity), 0);

  return (
    <div className="min-h-screen bg-bg-brown text-stone-100 flex flex-col font-sans selection:bg-gold selection:text-bg-brown" id="app_root">
      
      {/* 1. Header Navigation Bar */}
      <Navbar 
        cart={cart}
        onOpenCart={() => setCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* 2. Hero Presentation Banner */}
      <Hero 
        onExploreMenu={handleExploreMenu} 
        onScrollToSection={handleScrollToSection}
      />

      {/* 3. Promotional Highlights / Bento Deals Shortcut Section */}
      <section className="bg-bg-brown pt-12 pb-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Grand BBQ Platter bundle banner */}
          <div className="bg-gradient-to-br from-card-brown to-[#201510] border border-gold/20 p-6 rounded-2xl flex flex-col justify-between shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors"></div>
            <div>
              <div className="bg-gold-light px-3 py-1 rounded-full text-[9px] font-black text-gold tracking-widest uppercase mb-3 max-w-max border border-gold/20">
                ULTIMATE SHARER
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight font-serif">
                THE FAMOUS BBQ PLATTER
              </h3>
              <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                Leg Tikka, Bihari Boti, Malai Boti, Reshmi & Gola Kabab, Raita, Fried Rice, 2 Parathas & 1L Cold Drink.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-base font-black text-gold">Rs. 2,300 Only</span>
              <button
                onClick={() => {
                  const platterItem = MENU_ITEMS.find(m => m.id === 'pl1');
                  if (platterItem) handleAddToCart(platterItem);
                  setCartOpen(true);
                }}
                className="bg-gold hover:opacity-90 text-bg-brown px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                Order Platter →
              </button>
            </div>
          </div>

          {/* Card 2: Mid Night Feast promo banner */}
          <div className="bg-gradient-to-br from-card-brown to-[#201510] border border-gold/15 p-6 rounded-2xl flex flex-col justify-between shadow-xl relative overflow-hidden group" id="deals">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors"></div>
            <div>
              <div className="bg-gold-light px-3 py-1 rounded-full text-[9px] font-black text-gold tracking-widest uppercase mb-3 max-w-max border border-gold/20">
                🌙 MIDNIGHT COMBOS
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight font-serif">
                CRAVINGS AFTER MIDNIGHT?
              </h3>
              <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                Midnight Deals are valid up to 3:30 AM! Loaded with delicious Zinger Burgers, Club Sandwiches, French fries, and ice-cold soft drinks.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs text-stone-400 font-semibold italic">Starting at Rs. 670</span>
              <button
                onClick={() => handleScrollToSection('menu')}
                className="text-gold hover:text-white text-xs font-black uppercase tracking-wider flex items-center gap-1 transition-all"
              >
                <span>View Midnight Deals</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Card 3: Free delivery prompt badge check */}
          <div className="bg-gradient-to-br from-card-brown to-[#201510] border border-gold/10 p-6 rounded-2xl flex flex-col justify-between shadow-xl relative overflow-hidden group">
            <div>
              <div className="bg-emerald-600/15 px-3 py-1 rounded-full text-[9px] font-black text-emerald-400 tracking-widest uppercase mb-3 max-w-max border border-emerald-500/20">
                📍 GEO LOCATION
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight font-serif">
                FREE HOME DELIVERY
              </h3>
              <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                Piping hot delivery across Gulistan-e-Rafi, Malir #15, Model Colony, and neighboring Karachi addresses completely free. No minimum order constraints.
              </p>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gold/10 flex items-center gap-2.5 text-xs text-stone-300">
              <div className="bg-bg-brown p-1.5 rounded-lg border border-gold/10">
                🚴 Get Hot-packed Delivery
              </div>
              <span className="font-semibold text-stone-400 font-mono">6:30 PM - 3:30 AM</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Filterable & Searchable Interactive Food Menu */}
      <MenuSection 
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        menuRef={menuRef}
      />

      {/* 5. Rooftop Dine-in atmosphere highlights details */}
      <RooftopSection />

      {/* 6. Live Interactive Feedback / Ratings Box */}
      <section className="bg-card-brown py-14 border-t border-gold/15 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold tracking-widest text-gold uppercase block mb-1">
            Let Us Know Your Experience
          </span>
          <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2 font-serif">
            Rate Your Rooftop Dine-In
          </h2>
          <p className="text-xs text-stone-300 max-w-md mx-auto mb-6">
            Help our local culinary staff maintain stellar BBQ qualities. Rate us below!
          </p>

          {ratingSubmitted ? (
            <div className="bg-bg-brown/80 max-w-md mx-auto p-6 rounded-2xl border border-emerald-500/20 text-center animate-in zoom-in-95 duration-200">
              <span className="text-3xl block mb-2">🔥</span>
              <p className="text-stone-200 font-bold text-sm">Thank You For Your Outstanding Rating!</p>
              <p className="text-[11px] text-stone-400 mt-1">We will send your feedback straight to Haider's kitchen staff to keep roasting premium BBQ.</p>
            </div>
          ) : (
            <div className="bg-bg-brown/40 max-w-md mx-auto p-6 rounded-2xl border border-gold/15">
              <div className="flex justify-center gap-2.5 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    className="p-1 focus:outline-none transition-transform hover:scale-110 cursor-pointer"
                    aria-label={`Rate ${star} Stars`}
                  >
                    <Star 
                      size={28} 
                      className={star <= userRating 
                        ? 'fill-gold text-gold' 
                        : 'text-stone-600 hover:text-stone-400'
                      } 
                    />
                  </button>
                ))}
              </div>
              <p className="text-xs text-stone-300 font-medium mb-4">
                {userRating === 5 ? "Loved it! Excellent food & outstanding environment." :
                 userRating === 4 ? "Great experience! Food was delicious." :
                 userRating === 3 ? "Decent. BBQ was good but took some time." :
                 userRating === 2 ? "Below average. Needs spice improvement." :
                 "Highly unsatisfied with the charcoal BBQ."}
              </p>
              <button
                onClick={() => setRatingSubmitted(true)}
                className="bg-gold hover:opacity-90 text-bg-brown px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer focus:outline-none"
              >
                Submit Rating
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 7. Footer anchor section */}
      <Footer onScrollToTop={() => handleScrollToSection('app_root')} />

      {/* 8. Slide-in Shopping Cart drawer */}
      <CartSidebar 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* 9. Floating Cart Trigger for Mobile High-Conversion Screen space */}
      {totalCartItemsCount > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-gold text-bg-brown p-4 rounded-full shadow-2xl shadow-gold/40 border-2 border-[#ffdfaa] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold group"
          aria-label="Toggle Shopping Cart drawer"
        >
          <ShoppingCart size={24} className="group-hover:rotate-12 transition-transform duration-250 animate-bounce" />
          <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[11px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-bg-brown">
            {totalCartItemsCount}
          </span>
        </button>
      )}

      {/* 10. Sticky Bottom Cart Strip for scrolling users */}
      {showStickyBottomCart && !cartOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-card-brown border-t-2 border-gold px-4 py-3 shadow-2xl flex items-center justify-between animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-3">
            <span className="bg-gold-light text-gold p-2 rounded-xl shrink-0 hidden sm:block">
              🛒
            </span>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">
                Holding {totalCartItemsCount} item{totalCartItemsCount > 1 ? 's' : ''} in cart
              </p>
              <p className="text-[11px] text-[#ffdfaa] font-mono leading-none mt-0.5">
                Total: Rs. {totalCartValue.toLocaleString()}
              </p>
            </div>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="bg-gold hover:opacity-90 text-bg-brown px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            Checkout Now 💬
          </button>
        </div>
      )}

    </div>
  );
}
