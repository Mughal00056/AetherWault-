/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  user: string;
  avatar?: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: string;
  tags: string[];
  features: string[];
  specs: ProductSpec[];
  images: string[];
  fileSize: string;
  format: string;
  fileVersion: string;
  platform: 'Unreal Engine' | 'Unity' | 'Blender' | 'All Platforms';
  isFeatured?: boolean;
  downloadsCount: number;
  releaseDate: string;
  reviewsList: Review[];
}

export interface Category {
  id: string;
  name: string;
  count: number;
  icon: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedLicense: 'Personal' | 'Commercial' | 'Studio';
}

export interface User {
  email: string;
  username: string;
  avatar: string;
  joinedDate: string;
  balance: number;
  wishlist: string[]; // Product IDs
  purchasedProducts: string[]; // Product IDs
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: {
    productId: string;
    productTitle: string;
    productImage: string;
    price: number;
    quantity: number;
    license: string;
  }[];
  subtotal: number;
  discount: number;
  total: number;
  couponCode?: string;
  paymentMethod: string;
  status: 'Completed' | 'Pending' | 'Refunded';
  downloadToken: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  description: string;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  productIds: string[];
  tag: string;
}
