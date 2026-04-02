// Smart Pharmacy SaaS Platform - Mock Data

import type {
  User,
  Pharmacy,
  Product,
  InventoryItem,
  Order,
  Alert,
  Analytics,
  PlatformAnalytics,
  LocationHotspot,
  StockSummary,
} from './types';

// Users
export const users: User[] = [
  {
    id: 'u1',
    name: 'John Admin',
    email: 'super@pharmacy.com',
    role: 'super_admin',
    avatar: '/avatars/admin.jpg',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'u2',
    name: 'Sarah Manager',
    email: 'sarah@pharmacya.com',
    role: 'admin',
    pharmacyId: 'p1',
    avatar: '/avatars/sarah.jpg',
    createdAt: new Date('2024-02-15'),
  },
  {
    id: 'u3',
    name: 'Mike Staff',
    email: 'mike@pharmacyb.com',
    role: 'admin',
    pharmacyId: 'p2',
    createdAt: new Date('2024-03-01'),
  },
  {
    id: 'c1',
    name: 'Alice Customer',
    email: 'alice@email.com',
    role: 'customer',
    createdAt: new Date('2024-06-01'),
  },
  {
    id: 'c2',
    name: 'Bob Buyer',
    email: 'bob@email.com',
    role: 'customer',
    createdAt: new Date('2024-06-15'),
  },
];

// Pharmacies
export const pharmacies: Pharmacy[] = [
  {
    id: 'p1',
    name: 'HealthFirst Pharmacy',
    address: '123 Main Street, Downtown',
    phone: '+1 234 567 8900',
    email: 'contact@healthfirst.com',
    isActive: true,
    createdAt: new Date('2024-01-15'),
    settings: {
      currency: 'USD',
      timezone: 'America/New_York',
      lowStockThreshold: 10,
      enableTheftDetection: true,
    },
  },
  {
    id: 'p2',
    name: 'CarePlus Drugstore',
    address: '456 Oak Avenue, Westside',
    phone: '+1 234 567 8901',
    email: 'info@careplus.com',
    isActive: true,
    createdAt: new Date('2024-02-20'),
    settings: {
      currency: 'USD',
      timezone: 'America/New_York',
      lowStockThreshold: 15,
      enableTheftDetection: true,
    },
  },
  {
    id: 'p3',
    name: 'MediCare Pharmacy',
    address: '789 Pine Road, Eastend',
    phone: '+1 234 567 8902',
    email: 'hello@medicare.com',
    isActive: false,
    createdAt: new Date('2024-03-10'),
    settings: {
      currency: 'USD',
      timezone: 'America/Chicago',
      lowStockThreshold: 20,
      enableTheftDetection: false,
    },
  },
];

// Products
export const products: Product[] = [
  // Medicines
  {
    id: 'prod1',
    pharmacyId: 'p1',
    name: 'Paracetamol 500mg',
    description: 'Pain reliever and fever reducer. Effective for headaches, muscle aches, and reducing fever.',
    category: 'medicines',
    price: 8.99,
    costPrice: 5.50,
    image: 'https://images.pexels.com/photos/13779110/pexels-photo-13779110.jpeg',
    dosage: '1-2 tablets every 4-6 hours',
    manufacturer: 'PharmaCorp',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod2',
    pharmacyId: 'p1',
    name: 'Amoxicillin 250mg',
    description: 'Antibiotic used to treat bacterial infections including respiratory and urinary tract infections.',
    category: 'medicines',
    price: 15.99,
    costPrice: 9.00,
    image: 'https://images.pexels.com/photos/13779115/pexels-photo-13779115.jpeg',
    dosage: '1 capsule 3 times daily',
    manufacturer: 'MediPharm',
    requiresPrescription: true,
    isActive: true,
  },
  {
    id: 'prod3',
    pharmacyId: 'p1',
    name: 'Ibuprofen 400mg',
    description: 'Non-steroidal anti-inflammatory drug for pain, fever, and inflammation.',
    category: 'medicines',
    price: 12.50,
    costPrice: 7.25,
    image: 'https://images.pexels.com/photos/35166625/pexels-photo-35166625.jpeg',
    dosage: '1 tablet every 6-8 hours',
    manufacturer: 'HealthGen',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod4',
    pharmacyId: 'p1',
    name: 'Omeprazole 20mg',
    description: 'Proton pump inhibitor for treating acid reflux and stomach ulcers.',
    category: 'medicines',
    price: 18.75,
    costPrice: 11.00,
    image: 'https://images.pexels.com/photos/13779110/pexels-photo-13779110.jpeg',
    dosage: '1 capsule daily before breakfast',
    manufacturer: 'GastroHealth',
    requiresPrescription: false,
    isActive: true,
  },
  // Cosmetics
  {
    id: 'prod5',
    pharmacyId: 'p1',
    name: 'Moisturizing Face Cream',
    description: 'Hydrating cream with vitamin E and aloe vera for all skin types.',
    category: 'cosmetics',
    price: 24.99,
    costPrice: 14.00,
    image: 'https://images.pexels.com/photos/24602077/pexels-photo-24602077.jpeg',
    manufacturer: 'BeautyCare',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod6',
    pharmacyId: 'p1',
    name: 'Sunscreen SPF 50',
    description: 'Broad spectrum protection against UVA and UVB rays. Water resistant.',
    category: 'cosmetics',
    price: 19.99,
    costPrice: 12.00,
    image: 'https://images.pexels.com/photos/24602077/pexels-photo-24602077.jpeg',
    manufacturer: 'SunGuard',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod7',
    pharmacyId: 'p1',
    name: 'Anti-Aging Serum',
    description: 'Advanced formula with retinol and hyaluronic acid for youthful skin.',
    category: 'cosmetics',
    price: 45.00,
    costPrice: 25.00,
    image: 'https://images.pexels.com/photos/24602077/pexels-photo-24602077.jpeg',
    manufacturer: 'YouthGlow',
    requiresPrescription: false,
    isActive: true,
  },
  // Vitamins
  {
    id: 'prod8',
    pharmacyId: 'p1',
    name: 'Vitamin C 1000mg',
    description: 'Immune system support with powerful antioxidant properties.',
    category: 'vitamins',
    price: 14.99,
    costPrice: 8.00,
    image: 'https://images.pexels.com/photos/29060334/pexels-photo-29060334.jpeg',
    dosage: '1 tablet daily',
    manufacturer: 'VitaHealth',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod9',
    pharmacyId: 'p1',
    name: 'Multivitamin Complex',
    description: 'Complete daily nutrition with essential vitamins and minerals.',
    category: 'vitamins',
    price: 22.99,
    costPrice: 13.00,
    image: 'https://images.pexels.com/photos/29060334/pexels-photo-29060334.jpeg',
    dosage: '1 tablet daily with food',
    manufacturer: 'NutriMax',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod10',
    pharmacyId: 'p1',
    name: 'Omega-3 Fish Oil',
    description: 'Heart and brain health support with premium fish oil.',
    category: 'vitamins',
    price: 28.50,
    costPrice: 16.00,
    image: 'https://images.pexels.com/photos/29060334/pexels-photo-29060334.jpeg',
    dosage: '2 softgels daily',
    manufacturer: 'OceanHealth',
    requiresPrescription: false,
    isActive: true,
  },
  // Personal Care
  {
    id: 'prod11',
    pharmacyId: 'p1',
    name: 'Hand Sanitizer 500ml',
    description: '70% alcohol-based sanitizer with moisturizing aloe vera.',
    category: 'personal_care',
    price: 6.99,
    costPrice: 3.50,
    image: '/products/sanitizer.jpg',
    manufacturer: 'CleanHands',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod12',
    pharmacyId: 'p1',
    name: 'Antibacterial Soap',
    description: 'Gentle cleansing with antibacterial protection.',
    category: 'personal_care',
    price: 4.99,
    costPrice: 2.25,
    image: '/products/soap.jpg',
    manufacturer: 'PureClean',
    requiresPrescription: false,
    isActive: true,
  },
  // Baby Care
  {
    id: 'prod13',
    pharmacyId: 'p1',
    name: 'Baby Lotion',
    description: 'Gentle moisturizing lotion for delicate baby skin.',
    category: 'baby_care',
    price: 9.99,
    costPrice: 5.50,
    image: '/products/baby-lotion.jpg',
    manufacturer: 'BabySoft',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod14',
    pharmacyId: 'p1',
    name: 'Diaper Rash Cream',
    description: 'Soothing zinc oxide cream for diaper rash prevention and treatment.',
    category: 'baby_care',
    price: 11.99,
    costPrice: 6.75,
    image: '/products/diaper-cream.jpg',
    manufacturer: 'BabyCare',
    requiresPrescription: false,
    isActive: true,
  },
  // First Aid
  {
    id: 'prod15',
    pharmacyId: 'p1',
    name: 'First Aid Kit',
    description: 'Complete emergency kit with bandages, antiseptic, and essential supplies.',
    category: 'first_aid',
    price: 29.99,
    costPrice: 18.00,
    image: '/products/first-aid-kit.jpg',
    manufacturer: 'SafetyFirst',
    requiresPrescription: false,
    isActive: true,
  },
  {
    id: 'prod16',
    pharmacyId: 'p1',
    name: 'Adhesive Bandages Pack',
    description: 'Assorted sizes waterproof bandages for minor cuts and scrapes.',
    category: 'first_aid',
    price: 5.99,
    costPrice: 2.75,
    image: '/products/bandages.jpg',
    manufacturer: 'HealQuick',
    requiresPrescription: false,
    isActive: true,
  },
];

// Inventory
export const inventory: InventoryItem[] = [
  // Paracetamol batches
  {
    id: 'inv1',
    productId: 'prod1',
    pharmacyId: 'p1',
    batchNo: 'PARA-2024-001',
    quantity: 150,
    expiryDate: new Date('2026-06-15'),
    receivedDate: new Date('2024-01-10'),
    supplier: 'PharmaCorp Distribution',
  },
  {
    id: 'inv2',
    productId: 'prod1',
    pharmacyId: 'p1',
    batchNo: 'PARA-2024-002',
    quantity: 75,
    expiryDate: new Date('2026-08-20'),
    receivedDate: new Date('2024-03-15'),
    supplier: 'PharmaCorp Distribution',
  },
  // Amoxicillin - low stock
  {
    id: 'inv3',
    productId: 'prod2',
    pharmacyId: 'p1',
    batchNo: 'AMOX-2024-001',
    quantity: 8,
    expiryDate: new Date('2025-12-01'),
    receivedDate: new Date('2024-02-20'),
    supplier: 'MediPharm Supply',
  },
  // Ibuprofen
  {
    id: 'inv4',
    productId: 'prod3',
    pharmacyId: 'p1',
    batchNo: 'IBU-2024-001',
    quantity: 200,
    expiryDate: new Date('2026-04-10'),
    receivedDate: new Date('2024-01-25'),
    supplier: 'HealthGen Wholesale',
  },
  // Face Cream - expiring soon
  {
    id: 'inv5',
    productId: 'prod5',
    pharmacyId: 'p1',
    batchNo: 'FC-2023-005',
    quantity: 25,
    expiryDate: new Date('2024-08-30'),
    receivedDate: new Date('2023-08-15'),
    supplier: 'BeautyCare Direct',
  },
  // Vitamin C
  {
    id: 'inv6',
    productId: 'prod8',
    pharmacyId: 'p1',
    batchNo: 'VITC-2024-001',
    quantity: 120,
    expiryDate: new Date('2027-01-15'),
    receivedDate: new Date('2024-04-01'),
    supplier: 'VitaHealth Distribution',
  },
  // Hand Sanitizer
  {
    id: 'inv7',
    productId: 'prod11',
    pharmacyId: 'p1',
    batchNo: 'SAN-2024-003',
    quantity: 300,
    expiryDate: new Date('2026-12-31'),
    receivedDate: new Date('2024-05-10'),
    supplier: 'CleanHands Supply',
  },
  // Baby Lotion
  {
    id: 'inv8',
    productId: 'prod13',
    pharmacyId: 'p1',
    batchNo: 'BL-2024-001',
    quantity: 45,
    expiryDate: new Date('2026-09-15'),
    receivedDate: new Date('2024-03-20'),
    supplier: 'BabySoft Wholesale',
  },
  // First Aid Kit
  {
    id: 'inv9',
    productId: 'prod15',
    pharmacyId: 'p1',
    batchNo: 'FAK-2024-002',
    quantity: 5,
    expiryDate: new Date('2028-01-01'),
    receivedDate: new Date('2024-04-15'),
    supplier: 'SafetyFirst Direct',
  },
];

// Orders
export const orders: Order[] = [
  {
    id: 'ord1',
    pharmacyId: 'p1',
    customerId: 'c1',
    customerName: 'Alice Customer',
    items: [
      { productId: 'prod1', productName: 'Paracetamol 500mg', quantity: 2, price: 8.99, image: '/products/paracetamol.jpg' },
      { productId: 'prod8', productName: 'Vitamin C 1000mg', quantity: 1, price: 14.99, image: '/products/vitamin-c.jpg' },
    ],
    subtotal: 32.97,
    deliveryFee: 3.99,
    total: 36.96,
    status: 'delivered',
    deliveryAddress: {
      fullName: 'Alice Customer',
      phone: '+1 555 123 4567',
      street: '789 Elm Street, Apt 4B',
      city: 'Downtown',
      landmark: 'Near Central Park',
    },
    paymentMethod: 'card',
    timeline: [
      { status: 'pending', timestamp: new Date('2024-06-10T10:30:00') },
      { status: 'confirmed', timestamp: new Date('2024-06-10T10:35:00'), note: 'Order confirmed by pharmacy' },
      { status: 'processing', timestamp: new Date('2024-06-10T11:00:00'), note: 'Preparing your order' },
      { status: 'out_for_delivery', timestamp: new Date('2024-06-10T14:00:00'), note: 'Driver: John, ETA 30 mins' },
      { status: 'delivered', timestamp: new Date('2024-06-10T14:45:00'), note: 'Delivered successfully' },
    ],
    createdAt: new Date('2024-06-10T10:30:00'),
    estimatedDelivery: new Date('2024-06-10T15:00:00'),
  },
  {
    id: 'ord2',
    pharmacyId: 'p1',
    customerId: 'c2',
    customerName: 'Bob Buyer',
    items: [
      { productId: 'prod5', productName: 'Moisturizing Face Cream', quantity: 1, price: 24.99, image: '/products/face-cream.jpg' },
      { productId: 'prod6', productName: 'Sunscreen SPF 50', quantity: 2, price: 19.99, image: '/products/sunscreen.jpg' },
    ],
    subtotal: 64.97,
    deliveryFee: 3.99,
    total: 68.96,
    status: 'out_for_delivery',
    deliveryAddress: {
      fullName: 'Bob Buyer',
      phone: '+1 555 987 6543',
      street: '321 Oak Lane',
      city: 'Westside',
    },
    paymentMethod: 'cash',
    timeline: [
      { status: 'pending', timestamp: new Date('2024-06-12T09:15:00') },
      { status: 'confirmed', timestamp: new Date('2024-06-12T09:20:00') },
      { status: 'processing', timestamp: new Date('2024-06-12T10:00:00') },
      { status: 'out_for_delivery', timestamp: new Date('2024-06-12T13:30:00'), note: 'Driver: Sarah' },
    ],
    createdAt: new Date('2024-06-12T09:15:00'),
    estimatedDelivery: new Date('2024-06-12T15:00:00'),
    deliveryLocation: { lat: 40.7589, lng: -73.9851 },
  },
  {
    id: 'ord3',
    pharmacyId: 'p1',
    customerId: 'c1',
    customerName: 'Alice Customer',
    items: [
      { productId: 'prod9', productName: 'Multivitamin Complex', quantity: 1, price: 22.99, image: '/products/multivitamin.jpg' },
      { productId: 'prod13', productName: 'Baby Lotion', quantity: 2, price: 9.99, image: '/products/baby-lotion.jpg' },
      { productId: 'prod11', productName: 'Hand Sanitizer 500ml', quantity: 3, price: 6.99, image: '/products/sanitizer.jpg' },
    ],
    subtotal: 63.94,
    deliveryFee: 0,
    total: 63.94,
    status: 'processing',
    deliveryAddress: {
      fullName: 'Alice Customer',
      phone: '+1 555 123 4567',
      street: '789 Elm Street, Apt 4B',
      city: 'Downtown',
    },
    paymentMethod: 'mobile_money',
    timeline: [
      { status: 'pending', timestamp: new Date('2024-06-13T16:00:00') },
      { status: 'confirmed', timestamp: new Date('2024-06-13T16:05:00') },
      { status: 'processing', timestamp: new Date('2024-06-13T16:30:00'), note: 'Packing items' },
    ],
    createdAt: new Date('2024-06-13T16:00:00'),
    estimatedDelivery: new Date('2024-06-14T12:00:00'),
  },
  {
    id: 'ord4',
    pharmacyId: 'p1',
    customerId: 'c2',
    customerName: 'Bob Buyer',
    items: [
      { productId: 'prod15', productName: 'First Aid Kit', quantity: 1, price: 29.99, image: '/products/first-aid-kit.jpg' },
    ],
    subtotal: 29.99,
    deliveryFee: 3.99,
    total: 33.98,
    status: 'pending',
    deliveryAddress: {
      fullName: 'Bob Buyer',
      phone: '+1 555 987 6543',
      street: '321 Oak Lane',
      city: 'Westside',
    },
    paymentMethod: 'card',
    timeline: [
      { status: 'pending', timestamp: new Date('2024-06-14T08:45:00') },
    ],
    createdAt: new Date('2024-06-14T08:45:00'),
    estimatedDelivery: new Date('2024-06-14T16:00:00'),
  },
];

// Alerts
export const alerts: Alert[] = [
  {
    id: 'alert1',
    pharmacyId: 'p1',
    type: 'theft_suspected',
    severity: 'critical',
    title: 'Suspicious Activity Detected!',
    message: 'Unusual pattern: 15 units of Paracetamol sold to same customer within 2 hours. Possible resale activity.',
    productId: 'prod1',
    productName: 'Paracetamol 500mg',
    data: { customerId: 'c99', quantity: 15, timeWindow: '2 hours' },
    isResolved: false,
    createdAt: new Date('2024-06-14T11:30:00'),
  },
  {
    id: 'alert2',
    pharmacyId: 'p1',
    type: 'low_stock',
    severity: 'high',
    title: 'Low Stock Alert',
    message: 'Amoxicillin 250mg is running low. Only 8 units remaining.',
    productId: 'prod2',
    productName: 'Amoxicillin 250mg',
    isResolved: false,
    createdAt: new Date('2024-06-13T09:00:00'),
  },
  {
    id: 'alert3',
    pharmacyId: 'p1',
    type: 'expiring_soon',
    severity: 'medium',
    title: 'Products Expiring Soon',
    message: 'Moisturizing Face Cream batch FC-2023-005 expires in 2 months. 25 units remaining.',
    productId: 'prod5',
    productName: 'Moisturizing Face Cream',
    isResolved: false,
    createdAt: new Date('2024-06-12T08:00:00'),
  },
  {
    id: 'alert4',
    pharmacyId: 'p1',
    type: 'unusual_pattern',
    severity: 'medium',
    title: 'Unusual Sales Pattern',
    message: 'Sales of Vitamin C increased 300% compared to last week. Verify if promotional or suspicious.',
    productId: 'prod8',
    productName: 'Vitamin C 1000mg',
    isResolved: true,
    resolvedBy: 'Sarah Manager',
    resolvedAt: new Date('2024-06-11T15:00:00'),
    createdAt: new Date('2024-06-11T10:00:00'),
  },
  {
    id: 'alert5',
    pharmacyId: 'p1',
    type: 'bulk_purchase',
    severity: 'high',
    title: 'Bulk Purchase Warning',
    message: 'Customer attempted to purchase 50 units of Ibuprofen. Order flagged for review.',
    productId: 'prod3',
    productName: 'Ibuprofen 400mg',
    isResolved: false,
    createdAt: new Date('2024-06-14T14:20:00'),
  },
  {
    id: 'alert6',
    pharmacyId: 'p1',
    type: 'low_stock',
    severity: 'medium',
    title: 'Low Stock Alert',
    message: 'First Aid Kit stock is low. Only 5 units remaining.',
    productId: 'prod15',
    productName: 'First Aid Kit',
    isResolved: false,
    createdAt: new Date('2024-06-14T07:00:00'),
  },
];

// Analytics Data
export const analyticsData: Analytics = {
  totalRevenue: 125750.00,
  totalOrders: 1842,
  totalProducts: 156,
  totalCustomers: 892,
  revenueGrowth: 12.5,
  orderGrowth: 8.3,
  dailySales: [
    { date: '2024-06-01', revenue: 4250, orders: 62, items: 156 },
    { date: '2024-06-02', revenue: 3890, orders: 58, items: 142 },
    { date: '2024-06-03', revenue: 5120, orders: 75, items: 189 },
    { date: '2024-06-04', revenue: 4780, orders: 68, items: 172 },
    { date: '2024-06-05', revenue: 5340, orders: 79, items: 198 },
    { date: '2024-06-06', revenue: 4950, orders: 72, items: 181 },
    { date: '2024-06-07', revenue: 6210, orders: 91, items: 227 },
    { date: '2024-06-08', revenue: 5890, orders: 85, items: 213 },
    { date: '2024-06-09', revenue: 4120, orders: 59, items: 148 },
    { date: '2024-06-10', revenue: 4650, orders: 67, items: 168 },
    { date: '2024-06-11', revenue: 5780, orders: 84, items: 211 },
    { date: '2024-06-12', revenue: 6340, orders: 93, items: 234 },
    { date: '2024-06-13', revenue: 5920, orders: 87, items: 218 },
    { date: '2024-06-14', revenue: 6890, orders: 98, items: 245 },
  ],
  categorySales: [
    { category: 'medicines', revenue: 52815, percentage: 42 },
    { category: 'cosmetics', revenue: 27665, percentage: 22 },
    { category: 'vitamins', revenue: 21778, percentage: 17.3 },
    { category: 'personal_care', revenue: 11317, percentage: 9 },
    { category: 'baby_care', revenue: 7545, percentage: 6 },
    { category: 'first_aid', revenue: 4630, percentage: 3.7 },
  ],
  topProducts: [
    { productId: 'prod1', productName: 'Paracetamol 500mg', unitsSold: 1245, revenue: 11196.55 },
    { productId: 'prod8', productName: 'Vitamin C 1000mg', unitsSold: 856, revenue: 12831.44 },
    { productId: 'prod11', productName: 'Hand Sanitizer 500ml', unitsSold: 789, revenue: 5517.11 },
    { productId: 'prod5', productName: 'Moisturizing Face Cream', unitsSold: 432, revenue: 10795.68 },
    { productId: 'prod3', productName: 'Ibuprofen 400mg', unitsSold: 621, revenue: 7762.50 },
  ],
  hourlyActivity: [
    { hour: 8, orders: 45 },
    { hour: 9, orders: 78 },
    { hour: 10, orders: 112 },
    { hour: 11, orders: 134 },
    { hour: 12, orders: 98 },
    { hour: 13, orders: 87 },
    { hour: 14, orders: 125 },
    { hour: 15, orders: 145 },
    { hour: 16, orders: 132 },
    { hour: 17, orders: 118 },
    { hour: 18, orders: 156 },
    { hour: 19, orders: 142 },
    { hour: 20, orders: 89 },
  ],
};

// Location Hotspots
export const locationHotspots: LocationHotspot[] = [
  { id: 'loc1', lat: 40.7128, lng: -74.0060, orderCount: 342, revenue: 28500, area: 'Downtown' },
  { id: 'loc2', lat: 40.7589, lng: -73.9851, orderCount: 278, revenue: 23200, area: 'Midtown' },
  { id: 'loc3', lat: 40.7484, lng: -73.9857, orderCount: 198, revenue: 16500, area: 'Times Square' },
  { id: 'loc4', lat: 40.7614, lng: -73.9776, orderCount: 156, revenue: 13000, area: 'Upper East' },
  { id: 'loc5', lat: 40.7831, lng: -73.9712, orderCount: 134, revenue: 11200, area: 'Upper West' },
];

// Platform Analytics for Super Admin
export const platformAnalytics: PlatformAnalytics = {
  totalPharmacies: 3,
  activePharmacies: 2,
  totalRevenue: 387500,
  totalOrders: 5628,
  pharmacyPerformance: [
    { pharmacyId: 'p1', pharmacyName: 'HealthFirst Pharmacy', revenue: 125750, orders: 1842, growth: 12.5 },
    { pharmacyId: 'p2', pharmacyName: 'CarePlus Drugstore', revenue: 156200, orders: 2134, growth: 15.2 },
    { pharmacyId: 'p3', pharmacyName: 'MediCare Pharmacy', revenue: 105550, orders: 1652, growth: -3.8 },
  ],
  locationInsights: locationHotspots,
};

// Helper functions
export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByPharmacy(pharmacyId: string): Product[] {
  return products.filter(p => p.pharmacyId === pharmacyId);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export function getInventoryByProduct(productId: string): InventoryItem[] {
  return inventory.filter(i => i.productId === productId);
}

export function getStockSummary(pharmacyId: string): StockSummary[] {
  const pharmacyProducts = products.filter(p => p.pharmacyId === pharmacyId);
  
  return pharmacyProducts.map(product => {
    const batches = inventory.filter(i => i.productId === product.id);
    const totalStock = batches.reduce((sum, b) => sum + b.quantity, 0);
    
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const hasExpiringSoon = batches.some(b => b.expiryDate <= thirtyDaysFromNow);
    
    let status: StockSummary['status'] = 'in_stock';
    if (totalStock === 0) status = 'out_of_stock';
    else if (totalStock < 10) status = 'low_stock';
    else if (hasExpiringSoon) status = 'expiring_soon';
    
    return {
      productId: product.id,
      productName: product.name,
      totalStock,
      batches,
      status,
    };
  });
}

export function getOrdersByPharmacy(pharmacyId: string): Order[] {
  return orders.filter(o => o.pharmacyId === pharmacyId);
}

export function getOrdersByCustomer(customerId: string): Order[] {
  return orders.filter(o => o.customerId === customerId);
}

export function getAlertsByPharmacy(pharmacyId: string): Alert[] {
  return alerts.filter(a => a.pharmacyId === pharmacyId);
}

export function getUnresolvedAlerts(pharmacyId: string): Alert[] {
  return alerts.filter(a => a.pharmacyId === pharmacyId && !a.isResolved);
}

export function getPharmacyById(id: string): Pharmacy | undefined {
  return pharmacies.find(p => p.id === id);
}

export function getUserByRole(role: string): User | undefined {
  return users.find(u => u.role === role);
}
