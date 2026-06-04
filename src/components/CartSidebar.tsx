/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, Send, Phone, User, MapPin, ClipboardList, Check } from 'lucide-react';
import { CartItem, UserOrderInfo } from '../types';
import { COOPERATIVE_NUMBERS, FORMATTED_MOBILE_NUMBERS, RESTAURANT_INFO } from '../data';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onAddToCart: (item: any, variant?: string) => void;
  onRemoveFromCart: (item: any, variant?: string) => void;
  onClearCart: () => void;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart
}: CartSidebarProps) {
  
  // Buyer checkout details
  const [userInfo, setUserInfo] = useState<UserOrderInfo>({
    name: '',
    phone: '',
    address: '',
    orderType: 'Delivery',
    paymentMethod: 'Cash',
    instructions: ''
  });

  const [selectedWhatsAppIndex, setSelectedWhatsAppIndex] = useState<number>(0);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleOrderTypeChange = (type: 'Delivery' | 'DineIn' | 'Takeaway') => {
    setUserInfo(prev => ({ ...prev, orderType: type }));
  };

  const handlePaymentChange = (method: 'Cash' | 'Card' | 'JazzCash' | 'EasyPaisa') => {
    setUserInfo(prev => ({ ...prev, paymentMethod: method }));
  };

  // Checkout and build sweet custom WhatsApp URL string!
  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Field Validation Checks
    const errors: { [key: string]: string } = {};
    if (!userInfo.name.trim()) errors.name = 'Full Name is required.';
    if (!userInfo.phone.trim()) errors.phone = 'Valid Phone Number is required.';
    
    // Address is required unless DineIn is selected where table description is helpful
    if (userInfo.orderType !== 'DineIn' && !userInfo.address.trim()) {
      errors.address = 'Special delivery address is required.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    // Build perfect professional, easy-to-read WhatsApp text format
    const itemLines = cart.map((item, idx) => {
      const variantSuffix = item.selectedVariantValue ? ` (${item.selectedVariantValue})` : '';
      return `${idx + 1}. ${item.menuItem.name}${variantSuffix} x${item.quantity} - Rs. ${item.price * item.quantity}`;
    }).join('\n');

    const addressLabel = userInfo.orderType === 'DineIn' ? 'Table Details / Rooftop Note' : 'Delivery Address';

    const orderText = `I want to place order
--------------------------------------
👤 *CUSTOMER NAME:* ${userInfo.name}
📞 *PHONE:* ${userInfo.phone}
📍 *${addressLabel.toUpperCase()}:* ${userInfo.orderType === 'DineIn' ? (userInfo.address || 'Rooftop Dine-in') : userInfo.address}
🍽️ *ORDER TYPE:* ${userInfo.orderType === 'Delivery' ? '🛵 FREE Delivery' : userInfo.orderType === 'DineIn' ? '🌌 Rooftop Dine-In' : '🛍️ Takeaway'}
💵 *PAYMENT METHOD:* ${userInfo.paymentMethod}
${userInfo.instructions ? `📝 *SPECIAL INSTRUCTIONS:* ${userInfo.instructions}\n` : ''}
🛒 *ITEMS ORDERED:*
${itemLines}
--------------------------------------
💰 *TOTAL AMOUNT:* Rs. ${totalAmount.toLocaleString()}
🚚 *DELIVERY CHARGES:* FREE (No Extra Fees)
--------------------------------------
Thank you! Please confirm my order.`;

    // Retrieve active selected WhatsApp Number (Cleaned of extra hyphens/spaces)
    const activeNumber = COOPERATIVE_NUMBERS[selectedWhatsAppIndex];
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${activeNumber}?text=${encodeURIComponent(orderText)}`;
    
    // Open in a secure way (React JSX standard compliant)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      
      {/* Click outside container handler */}
      <div className="flex-1 hidden md:block" onClick={onClose}></div>

      {/* Cart Container Drawer */}
      <div className="w-full md:max-w-lg bg-bg-brown border-l border-gold/20 flex flex-col h-full shadow-2xl animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-gold/15 bg-[#1a0f0a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-gold" />
            <h2 className="text-lg font-black text-white uppercase tracking-tight font-serif">Your Cart</h2>
            <span className="bg-gold text-bg-brown text-[10px] font-black px-2 py-0.5 rounded-full">
              {totalItemsCount}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-gold rounded-lg transition-colors cursor-pointer focus:outline-none"
            aria-label="Close cart drawer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-gold/20 scrollbar-track-transparent">
          
          {cart.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl block mb-4">🛒</span>
              <p className="text-stone-450 font-bold uppercase text-xs tracking-wider">Your Cart is Empty</p>
              <p className="text-stone-400 text-xs mt-1.5 max-w-xs mx-auto">Browse our delicious menu, select custom portions, and click "Add to Cart" to build an order.</p>
              <button
                onClick={onClose}
                className="mt-6 px-6 py-3 bg-gold hover:opacity-90 text-bg-brown font-black rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer focus:outline-none"
              >
                Go Back to Menu
              </button>
            </div>
          ) : (
            <>
              {/* Selected Items List */}
              <div className="space-y-3">
                <div className="flex justify-between items-center px-1">
                  <span className="text-xs font-bold text-gold uppercase tracking-wider">Review Selections</span>
                  <button
                    onClick={onClearCart}
                    className="text-[11px] font-semibold text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer focus:outline-none"
                  >
                    <Trash2 size={12} /> Clear Cart
                  </button>
                </div>

                <div className="space-y-2.5">
                  {cart.map((item) => {
                    const priceSubtotal = item.price * item.quantity;
                    return (
                      <div
                        key={item.id}
                        className="bg-card-brown border border-gold/10 p-4 rounded-xl flex items-center justify-between gap-4 animate-in fade-in duration-200"
                      >
                        <div className="flex-1">
                          <h4 className="text-xs font-extrabold text-[#ffdfaa] uppercase leading-tight">
                            {item.menuItem.name}
                          </h4>
                          
                          {item.selectedVariantValue && (
                            <span className="inline-block mt-0.5 px-2 py-0.5 bg-bg-brown text-[10px] text-gold font-bold rounded-md border border-gold/15 uppercase">
                              Option: {item.selectedVariantValue}
                            </span>
                          )}

                          <div className="text-xs text-stone-400 mt-1">
                            Rs. {item.price.toLocaleString()} each
                          </div>
                        </div>

                        {/* Interactive Incrementor Controls */}
                        <div className="flex items-center bg-bg-brown border border-gold/15 rounded-lg overflow-hidden shrink-0">
                          <button
                            onClick={() => onRemoveFromCart(item.menuItem, item.selectedVariantValue)}
                            className="p-1.5 text-gold hover:bg-card-brown transition-colors cursor-pointer focus:outline-none"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-black min-w-[20px] text-center text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onAddToCart(item.menuItem, item.selectedVariantValue)}
                            className="p-1.5 text-gold hover:bg-card-brown transition-colors cursor-pointer focus:outline-none"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Sum block */}
                        <div className="text-right shrink-0 min-w-[64px]">
                          <span className="text-xs font-black text-white">
                            Rs. {priceSubtotal.toLocaleString()}
                          </span>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery and Booking Details Checkout Form */}
              <form onSubmit={handleCheckoutSubmit} className="border-t border-gold/15 pt-6 space-y-5">
                <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-1">
                  Step 2: Delivery & Contact Details
                </span>

                {/* Name field */}
                <div className="space-y-1.5">
                  <label htmlFor="chk_name" className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                      <User size={14} className="text-gold" />
                    </span>
                    <input
                      type="text"
                      id="chk_name"
                      name="name"
                      placeholder="e.g. Mannan Mir"
                      className="w-full bg-[#1a0f0a] text-stone-100 rounded-lg pl-9 pr-3 py-2.5 text-xs border border-gold/20 focus:outline-none focus:border-gold transition-colors"
                      value={userInfo.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="text-[10px] text-red-400 font-semibold">{fieldErrors.name}</p>
                  )}
                </div>

                {/* Phone number field */}
                <div className="space-y-1.5">
                  <label htmlFor="chk_phone" className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Contact Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                      <Phone size={14} className="text-gold" />
                    </span>
                    <input
                      type="tel"
                      id="chk_phone"
                      name="phone"
                      placeholder="e.g. 0312-3456789"
                      className="w-full bg-[#1a0f0a] text-stone-100 rounded-lg pl-9 pr-3 py-2.5 text-xs border border-gold/20 focus:outline-none focus:border-gold transition-colors"
                      value={userInfo.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="text-[10px] text-red-400 font-semibold">{fieldErrors.phone}</p>
                  )}
                </div>

                {/* Order Type Toggle Badges */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Order Preference
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { type: 'Delivery', label: '🛵 Delivery' },
                      { type: 'DineIn', label: '🌌 Rooftop' },
                      { type: 'Takeaway', label: '🥡 Takeaway' }
                    ].map((opt) => {
                      const isSelected = userInfo.orderType === opt.type;
                      return (
                        <button
                          key={opt.type}
                          type="button"
                          onClick={() => handleOrderTypeChange(opt.type as any)}
                          className={`text-[11px] font-bold py-2 rounded-lg border text-center transition-all cursor-pointer focus:outline-none ${
                            isSelected
                              ? 'bg-gold text-bg-brown border-gold font-extrabold'
                              : 'bg-[#1a0f0a] text-stone-300 border-stone-800 hover:border-gold/30'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic Address or Rooftop Table Input */}
                <div className="space-y-1.5">
                  <label htmlFor="chk_address" className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    {userInfo.orderType === 'DineIn' 
                      ? 'Rooftop Table No / Details (Optional)' 
                      : 'Complete Delivery Address'
                    } {userInfo.orderType !== 'DineIn' && <span className="text-rose-500">*</span>}
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 pt-2.5 flex items-start text-stone-500">
                      <MapPin size={14} className="text-gold" />
                    </span>
                    <textarea
                      id="chk_address"
                      name="address"
                      placeholder={userInfo.orderType === 'DineIn' 
                        ? 'e.g. Table No. 5, family section, or specify if reserving/arriving soon.'
                        : 'e.g. House #A-102, Block C, Malir, Karachi (FREE DELIVERY!)'
                      }
                      rows={2}
                      className="w-full bg-[#1a0f0a] text-stone-100 rounded-lg pl-9 pr-3 py-2 text-xs border border-gold/20 focus:outline-none focus:border-gold transition-colors resize-none"
                      value={userInfo.address}
                      onChange={handleInputChange}
                    />
                  </div>
                  {userInfo.orderType !== 'DineIn' && fieldErrors.address && (
                    <p className="text-[10px] text-red-400 font-semibold">{fieldErrors.address}</p>
                  )}
                </div>

                {/* Payment Method Badges */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Select Payment Method
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { method: 'Cash', label: '💵 Cash status' },
                      { method: 'Card', label: '💳 Credit/Debit' },
                      { method: 'JazzCash', label: '📱 JazzCash' },
                      { method: 'EasyPaisa', label: '📱 EasyPaisa' }
                    ].map((pm) => {
                      const isSelected = userInfo.paymentMethod === pm.method;
                      return (
                        <button
                          key={pm.method}
                          type="button"
                          onClick={() => handlePaymentChange(pm.method as any)}
                          className={`text-[10px] font-bold py-2 rounded-lg border text-center transition-all cursor-pointer focus:outline-none ${
                            isSelected
                              ? 'bg-gold text-bg-brown border-gold font-extrabold'
                              : 'bg-[#1a0f0a] text-stone-400 border-stone-800 hover:border-gold/30'
                          }`}
                        >
                          {pm.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Instructions */}
                <div className="space-y-1.5">
                  <label htmlFor="chk_instructions" className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Chef / Rider Note (Optional)
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 pt-2 flex items-start text-stone-500">
                      <ClipboardList size={14} className="text-gold" />
                    </span>
                    <input
                      type="text"
                      id="chk_instructions"
                      name="instructions"
                      placeholder="e.g. Make BBQ extra spicy, send colder soft drink, etc."
                      className="w-full bg-[#1a0f0a] text-stone-100 rounded-lg pl-9 pr-3 py-2 text-xs border border-gold/20 focus:outline-none focus:border-gold transition-colors"
                      value={userInfo.instructions}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* WhatsApp Dispatch Selection */}
                <div className="border-t border-gold/10 pt-4 space-y-2">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                    Choose Support WhatsApp Dispatcher
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {FORMATTED_MOBILE_NUMBERS.map((numStr, index) => {
                      const isSelected = selectedWhatsAppIndex === index;
                      return (
                        <button
                          key={numStr}
                          type="button"
                          onClick={() => setSelectedWhatsAppIndex(index)}
                          className={`flex items-center justify-center gap-1.5 p-2.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer focus:outline-none ${
                            isSelected
                              ? 'bg-emerald-600 text-white border-emerald-500 scale-[1.01] shadow-md shadow-emerald-600/20'
                              : 'bg-[#1a0f0a] text-stone-400 border-stone-850'
                          }`}
                        >
                          <Phone size={12} className={isSelected ? 'text-white' : 'text-emerald-400'} />
                          <span>Line {index + 1}: {numStr}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pricing summary */}
                <div className="bg-[#1a0f0a] p-4 rounded-xl border border-gold/10 text-xs space-y-2 shadow-inner">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Items Subtotal:</span>
                    <span className="text-white font-bold">Rs. {totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Delivery Charges:</span>
                    <span className="text-emerald-400 font-bold uppercase tracking-wider">FREE</span>
                  </div>
                  <div className="border-t border-gold/10 my-1 pt-2 flex justify-between text-sm">
                    <span className="text-gold font-bold uppercase">Grand Total:</span>
                    <span className="text-gold font-black underline decoration-double decoration-gold">
                      Rs. {totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Slogan details */}
                <div className="text-[10px] text-center text-stone-500">
                  Clicking "SEND ORDER" opens WhatsApp automatically on your device with your pre-formatted order template. Our dispatcher will confirm instantly!
                </div>

                {/* Big Action Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-4 rounded-xl font-extrabold text-sm uppercase tracking-widest transition-all cursor-pointer shadow-lg shadow-emerald-700/15 focus:outline-none group active:scale-[0.98]"
                >
                  <Send size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  <span>Send Order via WhatsApp</span>
                </button>

              </form>
            </>
          )}

        </div>

      </div>
    </div>
  );
}
