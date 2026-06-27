export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  sold: number;
  cartCount: number;
  images: string[];
  enginePower: string;
  country: string;
  maxSpeed: string;
  tireSize: string;
  isBestseller: boolean;
  isPromotion: boolean;
  promoPrice?: number;
  promoBonus?: string;
  promoBonusImage?: string;
  promoExpiresAt?: string;
  paymentMethods: string[];
  installmentPlans: InstallmentPlan[];
  reviews?: Review[];
  createdAt: string;
}

export interface InstallmentPlan {
  id: string;
  months: number;
  monthly: number;
  productId: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selected: boolean;
}

export interface Order {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  totalPrice: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  items: OrderItem[];
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  product: Product;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AdminStats {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  acceptedOrders: number;
  revenue: number;
  lowStock: { id: string; name: string; quantity: number }[];
  recentOrders: Order[];
  topProducts: { id: string; name: string; sold: number; images: string[]; price: number }[];
}

export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
}
