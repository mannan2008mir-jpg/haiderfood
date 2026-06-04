/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Clock, CreditCard, ShieldCheck, Flame, Users, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function RooftopSection() {
  return (
    <div className="bg-bg-brown text-stone-100 py-16 sm:py-24 border-t border-gold/10" id="rooftop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Grid */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Photos and Visual Grid */}
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold tracking-widest text-gold uppercase block mb-1">
              Malir's Premium Destination
            </span>
            <h2 className="text-3xl font-black text-white sm:text-4xl tracking-tight uppercase">
              HAIDER'S <span className="text-gold font-serif">ROOFTOP DINE-IN</span>
            </h2>
            <div className="w-20 h-1 bg-gold rounded-full mt-2 mb-6"></div>
            
            <p className="text-stone-300 text-sm leading-relaxed mb-6">
              Step away from the noisy streets of Karachi and ascend to our custom-designed, beautifully lit open-air rooftop. Surrounded by elegant lighting, a refreshing cool evening breeze, and the captivating aroma of live charcoal pits roasting fresh BBQ.
            </p>

            {/* Feature lists */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-card-brown border border-gold/10 rounded-xl p-4 flex items-start gap-3">
                <Users size={20} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gold uppercase tracking-wider">Family Seating</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Separate highly designated, peaceful environment for families.</p>
                </div>
              </div>

              <div className="bg-card-brown border border-gold/10 rounded-xl p-4 flex items-start gap-3">
                <Flame size={20} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gold uppercase tracking-wider">Live Coal Kitchen</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Watch our master chefs hand-skew and slow-roast your BBQ live.</p>
                </div>
              </div>

              <div className="bg-card-brown border border-gold/10 rounded-xl p-4 flex items-start gap-3">
                <ShieldCheck size={20} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gold uppercase tracking-wider">Secure Valet</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Spacious and secure vehicle parking with physical staff guard.</p>
                </div>
              </div>

              <div className="bg-card-brown border border-gold/10 rounded-xl p-4 flex items-start gap-3">
                <Clock size={20} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gold uppercase tracking-wider">Midnight Open</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Open late up to 3:30 AM for the legendary youth night outs.</p>
                </div>
              </div>
            </div>

            {/* Direct Information panel */}
            <div className="bg-card-brown/80 border border-gold/20 rounded-2xl p-6 mt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-gold" /> Location & Timings Box
              </h3>
              
              <div className="space-y-3.5 text-xs text-stone-300">
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gold block uppercase text-[10px]">ADDRESS</span>
                    <span>{RESTAURANT_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock size={16} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gold block uppercase text-[10px]">DINE-IN OPERATIONAL HOURS</span>
                    <span>Daily: 6:30 PM to 3:30 AM (Midnight Deals active from 11:30 PM!)</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CreditCard size={16} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gold block uppercase text-[10px]">ACCEPTED PAYMENTS AT COUNTER</span>
                    <span className="flex flex-wrap gap-1.5 mt-1.5">
                      {RESTAURANT_INFO.paymentMethods.map(method => (
                        <span key={method} className="bg-bg-brown px-2.5 py-1 rounded border border-gold/15 text-[10px] font-semibold text-white">
                          ✔️ {method}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Image Container Showcase */}
          <div className="lg:col-span-6 mt-12 lg:mt-0">
            <div className="relative rounded-3xl overflow-hidden border-2 border-gold/20 shadow-2xl">
              {/* Image from Unsplash representing exquisite Pakistani rooftop BBQ atmosphere */}
              <img 
                src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=1000"
                alt="Exquisite charcoal BBQ pit slow grilling malai boti kababs"
                className="w-full h-96 object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-brown via-bg-brown/20 to-transparent"></div>
              
              {/* Quote overlay on image */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-left">
                <p className="text-xl font-serif text-white italic font-black leading-snug drop-shadow-md">
                  "The stars align when raw fire meets spiced heritage."
                </p>
                <span className="text-xs text-gold font-bold tracking-wider uppercase block mt-1.5">
                  — HAIDER ROOFTOP SPICE PHILOSOPHY
                </span>
              </div>
            </div>

            {/* Quick action card info */}
            <div className="mt-4 text-center">
              <span className="text-[11px] text-stone-500 italic block">
                No Reservation Fees required. Simply arrive with friends & family to claim a rooftop table!
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
