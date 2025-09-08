export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  images: string[];
  price: number;
  compareAtPrice?: number;
  available: boolean;
  sku: string;
  variants: ProductVariant[];
  collections: string[];
  tags: string[];
  featured: boolean;
  badge?: 'New' | 'Sale' | 'Sold Out';
  sizeGuide?: string;
  fabric?: string;
  care?: string;
  seo: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

export interface ProductVariant {
  id: string;
  title: string;
  option1: string; // Size
  option2?: string; // Color
  price: number;
  compareAtPrice?: number;
  available: boolean;
  inventory: number;
  sku: string;
  barcode?: string;
}

export interface Collection {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: string;
  seo: {
    title: string;
    description: string;
  };
}

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
  title: string;
  image: string;
  price: number;
  size: string;
  color?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  province: string;
  zip: string;
  country: string;
  phone?: string;
  default: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  email: string;
  total: number;
  subtotal: number;
  tax: number;
  shipping: number;
  discount?: number;
  currency: 'INR' | 'USD';
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: CartItem[];
  shippingAddress: Address;
  billingAddress: Address;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}