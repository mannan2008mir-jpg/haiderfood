/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, MapPin, Phone, Clock, CreditCard, ChevronUp } from 'lucide-react';
import { RESTAURANT_INFO, FORMATTED_MOBILE_NUMBERS } from '../data';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#130b07] text-stone-100 border-t border-gold/20" id="footer_root">
      
      {/* Footer Top Info Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-gold text-bg-brown p-2 rounded-xl">
                <Flame size={18} className="fill-bg-brown" />
              </div>
              <div>
                <span className="font-extrabold text-lg tracking-tight text-gold block uppercase font-serif">
                  Haider
                </span>
                <span className="text-[9px] font-bold tracking-[0.2em] text-gold block uppercase -mt-1">
                  FAST FOOD & BBQ
                </span>
              </div>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              Serving the absolute authentic charcoal-prepared BBQ platters, loaded cheese club sandwiches, thick creamy handis, and traditional tandoori delights in Karachi. Experience prime rooftops or receive fast free delivery right to your doorsteps.
            </p>
            
            {/* Payment Method Badges */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] text-stone-500 font-bold tracking-widest block uppercase">Accepted Payment Handlers:</span>
              <div className="flex flex-wrap gap-1">
                {RESTAURANT_INFO.paymentMethods.map(method => (
                  <span key={method} className="bg-card-brown text-[9px] font-semibold text-stone-300 border border-stone-800 px-2 py-0.5 rounded">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Live Contacts list */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-black text-gold uppercase tracking-wider">
              Hotline & Support
            </h3>
            <div className="w-12 h-0.5 bg-gold/60"></div>
            
            <p className="text-stone-400 text-xs">
              Call us immediately to place manual orders or ask about directions to our rooftop!
            </p>

            <div className="space-y-2.5 text-xs text-stone-300">
              {FORMATTED_MOBILE_NUMBERS.map((numStr, idx) => (
                <div key={numStr} className="flex items-center gap-2">
                  <span className="bg-card-brown text-gold p-1.5 rounded-lg border border-gold/10 text-[10px] font-bold">
                    LINE {idx + 1}
                  </span>
                  <a href={`tel:${numStr.replace(/-/g, '')}`} className="hover:text-gold transition-colors font-mono">
                    {numStr}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Location Details & SEO block */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-black text-gold uppercase tracking-wider">
              Visit Our Rooftop
            </h3>
            <div className="w-12 h-0.5 bg-gold/60"></div>

            <div className="space-y-3 text-xs text-stone-300">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock size={16} className="text-gold shrink-0 mt-0.5" />
                <span>Operating Timings: 6:30 PM to 3:30 AM Daily</span>
              </div>
            </div>
          </div>

        </div>

        {/* Small Bottom Strip */}
        <div className="pt-10 mt-10 border-t border-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            <span>© {currentYear} {RESTAURANT_INFO.name}. All Rights Reservable.</span>
            <span className="block sm:inline sm:ml-2 text-[10px] text-stone-600">Designed with modern luxury themes. Free Delivery.</span>
          </div>

          <button
            onClick={onScrollToTop}
            className="flex items-center gap-1 bg-card-brown hover:bg-gold hover:text-bg-brown px-3.5 py-1.5 rounded-lg border border-gold/15 transition-all text-stone-400 text-[11px] font-bold cursor-pointer"
          >
            <ChevronUp size={14} /> Back To Top
          </button>
        </div>

      </div>
    </footer>
  );
}
