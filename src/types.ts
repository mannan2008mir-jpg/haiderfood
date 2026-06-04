/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description?: string;
  price: number; // base price or default price
  prices?: {
    [key: string]: number; // supports custom variants like "Half"/"Full" or "Small"/"Large" or "Regular"/"500ml" etc.
  };
  isChefSpecial?: boolean;
  image?: string;
}

export interface CartItem {
  id: string; // unique cart item ID (composed of itemId + selected price variant key)
  menuItem: MenuItem;
  selectedVariantValue?: string; // e.g. "Half", "Full", "Leg", "Chest"
  price: number;
  quantity: number;
}

export interface UserOrderInfo {
  name: string;
  phone: string;
  address: string;
  orderType: 'Delivery' | 'DineIn' | 'Takeaway';
  paymentMethod: 'Cash' | 'Card' | 'JazzCash' | 'EasyPaisa';
  instructions?: string;
}
