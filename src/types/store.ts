export type FlavorId = 'og' | 'ultra' | 'mango' | 'pipeline' | 'violet' | 'blue';

export type PackSize = 1 | 4 | 24;

export type LineupType = 'Classic' | 'Ultra' | 'Juice';

export type LineupFilter = 'all' | LineupType;

export interface Flavor {
  id: FlavorId;
  name: string;
  lineup: LineupType;
  badge: string;
  colorName: string;
  hexAccent: string;
  hexBody: string;
  hexOnAccent: string;
  img: string;
  sku: string;
  calories: string;
  sugar: string;
  caffeine: string;
  desc: string;
  prices: Record<PackSize, number>;
}

export interface CartItem {
  key: string;
  flavorId: FlavorId | 'variety';
  pack: PackSize;
  qty: number;
  name: string;
  detail?: string;
  price: number;
  hexAccent: string;
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  paymentMethod: 'Card' | 'Cash on Delivery';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}
