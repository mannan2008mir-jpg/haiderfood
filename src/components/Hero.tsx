/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Utensils, Star, ThumbsUp, Sparkles, MapPin, Truck, HelpCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface HeroProps {
  onExploreMenu: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Hero({ onExploreMenu, onScrollToSection }: HeroProps) {
  return (
    <div className="relative bg-bg-brown text-stone-100 overflow-hidden" id="hero_root">
      {/* Decorative ambient gradient backdrop */}
      <div className="absolute inset-0 bg-radial-at-t from-[#301c13] via-bg-brown to-[#0e0502] opacity-80 z-0"></div>
      
      {/* Grill smoke textures (simulated) */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1600')] bg-cover bg-center mix-blend-overlay opacity-25 z-0"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-20 sm:pb-32 z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Hero Left Content Column */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-light border border-gold/30 max-w-max mb-6">
              <Sparkles size={14} className="text-gold animate-spin" />
              <span className="text-xs font-bold tracking-wider text-gold uppercase">
                {RESTAURANT_INFO.tagline}
              </span>
            </div>
            
            <h1 className="text-4xl tracking-tight font-extrabold sm:text-5xl md:text-6xl text-white">
              <span className="block text-gradient bg-clip-text text-transparent bg-gradient-to-r from-white via-stone-100 to-[#ffdfaa]">
                HAIDER FAST FOOD
              </span>
              <span className="block text-gold mt-1 drop-shadow-lg font-serif">
                & BAR B.Q
              </span>
            </h1>
            
            <p className="mt-4 text-base text-stone-300 sm:text-lg md:text-xl leading-relaxed">
              Experience the supreme magic of melt-in-the-mouth <strong className="text-gold">Beef Bihari Boti</strong>, aromatic <strong className="text-gold">Koyla Karhai</strong>, and Karachi's crunchiest <strong className="text-gold">Zinger Burgers</strong>. Prepared live on coal on our stunning open-air rooftop.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-sm font-extrabold rounded-xl text-bg-brown bg-gold hover:opacity-90 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-gold/20 focus:outline-none cursor-pointer group"
                id="hero_btn_menu"
              >
                <Utensils size={16} className="mr-2 group-hover:rotate-12 transition-transform" />
                EXPLORE FULL MENU
              </button>
              
              <button
                onClick={() => onScrollToSection('rooftop')}
                className="inline-flex items-center justify-center px-8 py-4 border border-gold/30 text-sm font-extrabold rounded-xl text-gold bg-card-brown hover:bg-[#36241a] hover:border-gold/60 transition-all duration-300 transform hover:-translate-y-0.5 justify-center focus:outline-none cursor-pointer"
                id="hero_btn_rooftop"
              >
                ROOFTOP DINE-IN INFO
              </button>
            </div>

            {/* Quick Metrics Strip */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-gold/15 pt-8">
              <div>
                <span className="block text-xl sm:text-2xl font-black text-gold">FREE</span>
                <span className="block text-[11px] font-semibold text-stone-400 uppercase tracking-widest mt-0.5">
                  Delivery (Malir)
                </span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-gold">6:30 PM</span>
                <span className="block text-[11px] font-semibold text-stone-400 uppercase tracking-widest mt-0.5">
                  PM Till 3:30 AM
                </span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-gold">100%</span>
                <span className="block text-[11px] font-semibold text-stone-400 uppercase tracking-widest mt-0.5">
                  Fresh Charcoal BBQ
                </span>
              </div>
            </div>

          </div>

          {/* Hero Right Media / Visual Stack Column */}
          <div className="mt-16 sm:mt-20 lg:mt-0 lg:col-span-5 relative">
            <div className="space-y-4">
              
              {/* Overlapping Bento Visual Layout */}
              <div className="grid grid-cols-12 gap-4">
                
                {/* Main Image */}
                <div className="col-span-8 relative">
                   <div className="aspect-h-12 aspect-w-10 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/20 transform -rotate-2">
                    <img 
                      src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600"
                      alt="Sizzling BBQ Grill skewers at Haider Fast Food"
                      className="w-full h-72 object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-gold text-bg-brown border border-[#ffdfaa] px-4 py-2 rounded-xl text-xs font-black shadow-lg uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                    <Star size={12} className="fill-bg-brown" />
                    <span>BEST BBQ IN TOWN</span>
                  </div>
                </div>

                {/* Second Sub-image and Badge list */}
                <div className="col-span-4 space-y-4">
                  <div className="aspect-h-1 aspect-w-1 rounded-xl overflow-hidden shadow-xl border border-gold/10 relative top-6">
                    <img 
                      src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400"
                      alt="Gourmet Zinger Burger"
                      className="w-full h-28 object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="aspect-h-1 aspect-w-1 rounded-xl overflow-hidden shadow-xl border border-gold/10 relative top-6">
                    <img 
                      src="https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=400"
                      alt="Golden crispy Broast piece"
                      className="w-full h-28 object-cover hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

              </div>

              {/* Trust Badge overlay */}
              <div className="bg-card-brown border border-gold/20 p-4 rounded-2xl flex items-center gap-3 shadow-xl max-w-max ml-auto relative top-4">
                <ThumbsUp size={20} className="text-gold shrink-0" />
                <div className="text-left">
                  <span className="block text-xs font-extrabold text-gold uppercase tracking-wide">
                    Clean & Hygienic
                  </span>
                  <p className="text-[10px] text-stone-350">
                    Sourced daily, spiced meticulously, served piping hot.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Wave transition spacer */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-bg-brown to-transparent"></div>
    </div>
  );
}
