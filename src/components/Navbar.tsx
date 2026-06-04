/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ShoppingCart, Compass, Clock, MapPin, Phone, Menu, X, Flame } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Navbar({ cart, onOpenCart, onScrollToSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: 'Our Story', targetId: 'about' },
    { label: 'Full Menu', targetId: 'menu' },
    { label: 'Chef Specials', targetId: 'specials' },
    { label: 'Dine-In Rooftop', targetId: 'rooftop' },
    { label: 'Deals', targetId: 'deals' },
  ];

  const handleLinkClick = (targetId: string) => {
    onScrollToSection(targetId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-bg-brown/95 border-b border-gold/20 backdrop-blur-md shadow-lg" id="navbar_root">
      {/* Top Banner with Delivery & Phone details */}
      <div className="bg-gold text-bg-brown px-4 py-1.5 text-xs font-semibold tracking-wider flex justify-between items-center max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span>🛵</span>
          <span>FREE DELIVERY ACROSS MALIR & VICINITY</span>
        </div>
        <div className="flex items-center gap-4 hidden sm:flex">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>6:30 PM - 3:30 AM</span>
          </div>
          <div className="flex items-center gap-1">
            <Phone size={12} />
            <span>0335-6266-444</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand */}
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => handleLinkClick('navbar_root')}
            id="nav_brand"
          >
            <div className="bg-gold text-bg-brown p-2.5 rounded-xl block border border-[#ffdfaa] shadow-md shadow-gold/20 group-hover:scale-105 transition-transform duration-200">
              <Flame size={22} className="fill-bg-brown" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-gold block uppercase font-serif">
                Haider
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#ffdfaa] block uppercase -mt-1">
                FAST FOOD & BBQ
              </span>
            </div>
          </div>

          {/* Desktop Navigation Link Toggles */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.targetId}
                onClick={() => handleLinkClick(link.targetId)}
                className="text-stone-300 hover:text-gold text-sm font-semibold tracking-wide uppercase transition-colors duration-200 cursor-pointer py-2 focus:outline-none"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile Right Cart Button & Menu Trigger Toggle */}
          <div className="flex items-center gap-4">
            
            {/* Elegant Golden Search/Cart Badge Link */}
            <button
              id="header_cart_button"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-card-brown text-gold border border-gold/25 hover:bg-gold hover:text-bg-brown transition-all duration-300 shadow-md flex items-center gap-1 focus:outline-none"
              aria-label="View shopping cart"
            >
              <ShoppingCart size={20} />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse border border-bg-brown">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Menu Trigger Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gold hover:bg-card-brown transition-all duration-200 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-bg-brown border-t border-gold/10 px-4 pt-4 pb-6 space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-1 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.targetId}
                onClick={() => handleLinkClick(link.targetId)}
                className="text-stone-300 hover:text-gold hover:bg-card-brown text-left block px-3 py-3 rounded-xl text-base font-semibold tracking-wide transition-all uppercase focus:outline-none"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="border-t border-gold/10 pt-4 flex flex-col gap-2.5 text-xs text-stone-400">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-gold" />
              <span>Timings: 6:30 PM - 3:30 AM Daily</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-gold" />
              <span>D-2, Gulistan-e-Rafi Malir #15, Karachi</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
