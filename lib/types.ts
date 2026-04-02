// Smart Pharmacy SaaS Platform - Type Definitions

export type UserRole = 'super_admin' | 'admin' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  pharmacyId?: string;
  avatar?: string;
  createdAt: Date;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: string;
  isActive: boolean;
  createdAt: Date;
  settings: PharmacySettings;
}

export interface PharmacySettings {
  currency: string;
  timezone: string;
  lowStockThreshold: number;
  enableTheftDetection: boolean;
}

export type ProductCategory = 'medicines' | 'cosmetics' | 'personal_care' | 'vitamins' | 'baby_care' | 'first_aid';

export interface Product {
  id: string;
  pharmacyId: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  costPrice: number;
  image: string;
  dosage?: string;
  manufacturer: string;
  requiresPrescription: boolean;
  isActive: boolean;
}

export interface InventoryItem {
  id: string;
  productId: string;
  pharmacyId: string;
  batchNo: string;
  quantity: number;
  expiryDate: Date;
  receivedDate: Date;
  supplier: string;
}

export interface StockSummary {
  productId: string;
  productName: string;
  totalStock: number;
  batches: InventoryItem[];
  status: 'in_stock' | 'low_stock' | 'out_of_stock' | 'expiring_soon';
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  image: string;
}

export interface OrderTimeline {
  status: OrderStatus;
  timestamp: Date;
  note?: string;
}

export interface Order {
  id: string;
  pharmacyId: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  deliveryAddress: DeliveryAddress;
  paymentMethod: 'cash' | 'card' | 'mobile_money';
  timeline: OrderTimeline[];
  createdAt: Date;
  estimatedDelivery?: Date;
  deliveryLocation?: {
    lat: number;
    lng: number;
  };
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  landmark?: string;
}

export type AlertType = 'theft_suspected' | 'unusual_pattern' | 'low_stock' | 'expiring_soon' | 'high_refund' | 'bulk_purchase';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface Alert {
  id: string;
  pharmacyId: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  message: string;
  productId?: string;
  productName?: string;
  data?: Record<string, unknown>;
  isResolved: boolean;
  resolvedBy?: string;
  resolvedAt?: Date;
  createdAt: Date;
}

export interface DailySales {
  date: string;
  revenue: number;
  orders: number;
  items: number;
}

export interface CategorySales {
  category: ProductCategory;
  revenue: number;
  percentage: number;
}

export interface TopProduct {
  productId: string;
  productName: string;
  unitsSold: number;
  revenue: number;
}

export interface Analytics {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenueGrowth: number;
  orderGrowth: number;
  dailySales: DailySales[];
  categorySales: CategorySales[];
  topProducts: TopProduct[];
  hourlyActivity: { hour: number; orders: number }[];
}

export interface LocationHotspot {
  id: string;
  lat: number;
  lng: number;
  orderCount: number;
  revenue: number;
  area: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

// Platform-wide analytics for super admin
export interface PlatformAnalytics {
  totalPharmacies: number;
  activePharmacies: number;
  totalRevenue: number;
  totalOrders: number;
  pharmacyPerformance: {
    pharmacyId: string;
    pharmacyName: string;
    revenue: number;
    orders: number;
    growth: number;
  }[];
  locationInsights: LocationHotspot[];
}
