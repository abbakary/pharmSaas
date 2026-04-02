// Real-Time Notifications System
// Supports push notifications, in-app notifications, and WebSocket updates

export type NotificationType =
  | 'order_placed'
  | 'order_confirmed'
  | 'order_shipped'
  | 'order_delivered'
  | 'low_stock'
  | 'stock_alert'
  | 'expiring_soon'
  | 'theft_suspected'
  | 'payment_received'
  | 'system_alert'
  | 'promotion'
  | 'message';

export type NotificationPriority = 'low' | 'normal' | 'high' | 'critical';

export type NotificationChannel = 'in_app' | 'email' | 'sms' | 'push' | 'web_socket';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  priority: NotificationPriority;
  channels: NotificationChannel[];
  read: boolean;
  data?: Record<string, any>;
  createdAt: Date;
  expiresAt?: Date;
  actionUrl?: string;
}

export interface NotificationPreferences {
  userId: string;
  enabledChannels: NotificationChannel[];
  notificationTypes: Record<NotificationType, boolean>;
  quietHours?: {
    enabled: boolean;
    startTime: string; // HH:mm
    endTime: string;
  };
}

/**
 * Create a notification
 */
export function createNotification(
  userId: string,
  type: NotificationType,
  title: string,
  message: string,
  options: {
    priority?: NotificationPriority;
    channels?: NotificationChannel[];
    data?: Record<string, any>;
    actionUrl?: string;
    expiresIn?: number; // hours
  } = {}
): Notification {
  const expiresAt = options.expiresIn
    ? new Date(Date.now() + options.expiresIn * 60 * 60 * 1000)
    : undefined;

  return {
    id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId,
    type,
    title,
    message,
    priority: options.priority || 'normal',
    channels: options.channels || ['in_app'],
    read: false,
    data: options.data,
    createdAt: new Date(),
    expiresAt,
    actionUrl: options.actionUrl,
  };
}

/**
 * Get notification icon based on type
 */
export function getNotificationIcon(type: NotificationType): string {
  const icons: Record<NotificationType, string> = {
    order_placed: '📦',
    order_confirmed: '✓',
    order_shipped: '🚚',
    order_delivered: '🏠',
    low_stock: '⚠️',
    stock_alert: '📊',
    expiring_soon: '⏰',
    theft_suspected: '🚨',
    payment_received: '💳',
    system_alert: '⚙️',
    promotion: '🎉',
    message: '💬',
  };

  return icons[type] || '📢';
}

/**
 * Get notification priority color
 */
export function getPriorityColor(priority: NotificationPriority): string {
  const colors: Record<NotificationPriority, string> = {
    low: 'text-gray-500',
    normal: 'text-blue-500',
    high: 'text-orange-500',
    critical: 'text-red-600',
  };

  return colors[priority];
}

/**
 * Get notification background color
 */
export function getPriorityBackground(priority: NotificationPriority): string {
  const colors: Record<NotificationPriority, string> = {
    low: 'bg-gray-50',
    normal: 'bg-blue-50',
    high: 'bg-orange-50',
    critical: 'bg-red-50',
  };

  return colors[priority];
}

/**
 * Notification Templates
 */
export const notificationTemplates = {
  // Order Notifications
  orderPlaced: (orderId: string, total: number): Notification =>
    createNotification(
      'customer',
      'order_placed',
      'Order Placed Successfully',
      `Your order #${orderId} for $${total.toFixed(2)} has been placed.`,
      {
        priority: 'normal',
        channels: ['in_app', 'email', 'push'],
        actionUrl: `/shop/orders/${orderId}`,
        data: { orderId, total },
      }
    ),

  orderConfirmed: (orderId: string): Notification =>
    createNotification(
      'customer',
      'order_confirmed',
      'Order Confirmed',
      `Your order #${orderId} has been confirmed and is being prepared.`,
      {
        priority: 'normal',
        channels: ['in_app', 'email', 'push'],
        actionUrl: `/shop/track/${orderId}`,
        data: { orderId },
      }
    ),

  orderShipped: (orderId: string, estimatedDelivery: Date): Notification =>
    createNotification(
      'customer',
      'order_shipped',
      'Order Shipped',
      `Your order #${orderId} is on its way! Estimated delivery: ${estimatedDelivery.toLocaleDateString()}`,
      {
        priority: 'normal',
        channels: ['in_app', 'email', 'push', 'sms'],
        actionUrl: `/shop/track/${orderId}`,
        data: { orderId, estimatedDelivery },
      }
    ),

  orderDelivered: (orderId: string): Notification =>
    createNotification(
      'customer',
      'order_delivered',
      'Order Delivered',
      `Your order #${orderId} has been delivered. Thank you for your purchase!`,
      {
        priority: 'normal',
        channels: ['in_app', 'push'],
        actionUrl: `/shop/orders/${orderId}`,
        data: { orderId },
      }
    ),

  // Stock Notifications
  lowStock: (productName: string, quantity: number): Notification =>
    createNotification(
      'admin',
      'low_stock',
      'Low Stock Alert',
      `${productName} has only ${quantity} units remaining.`,
      {
        priority: 'high',
        channels: ['in_app', 'email', 'push'],
        actionUrl: '/admin/inventory',
        expiresIn: 24,
      }
    ),

  expiringSoon: (productName: string, batchNo: string, expiryDate: Date): Notification =>
    createNotification(
      'admin',
      'expiring_soon',
      'Product Expiring Soon',
      `${productName} (Batch: ${batchNo}) expires on ${expiryDate.toLocaleDateString()}`,
      {
        priority: 'high',
        channels: ['in_app', 'email'],
        actionUrl: '/admin/inventory',
        expiresIn: 72,
        data: { batchNo, expiryDate },
      }
    ),

  // Theft Alerts
  suspiciousActivity: (activity: string, riskScore: number): Notification =>
    createNotification(
      'admin',
      'theft_suspected',
      'Suspicious Activity Detected',
      activity,
      {
        priority: riskScore > 70 ? 'critical' : 'high',
        channels: ['in_app', 'email', 'push', 'sms'],
        actionUrl: '/admin/alerts',
        expiresIn: 48,
        data: { riskScore },
      }
    ),

  // Payment Notifications
  paymentReceived: (orderId: string, amount: number, method: string): Notification =>
    createNotification(
      'admin',
      'payment_received',
      'Payment Received',
      `Payment of $${amount.toFixed(2)} via ${method} for order #${orderId}`,
      {
        priority: 'normal',
        channels: ['in_app', 'email'],
        data: { orderId, amount, method },
      }
    ),

  // System Notifications
  systemMaintenance: (startTime: Date, duration: number): Notification =>
    createNotification(
      'all',
      'system_alert',
      'System Maintenance Scheduled',
      `Maintenance scheduled for ${startTime.toLocaleString()} (${duration} hours)`,
      {
        priority: 'high',
        channels: ['in_app', 'email'],
        expiresIn: duration,
      }
    ),

  // Promotion
  newPromotion: (title: string, discount: number): Notification =>
    createNotification(
      'customer',
      'promotion',
      title,
      `Get ${discount}% off on selected items. Limited time offer!`,
      {
        priority: 'low',
        channels: ['in_app', 'email', 'push'],
        actionUrl: '/shop/search',
      }
    ),
};

/**
 * WebSocket Notification Manager
 */
export class NotificationManager {
  private ws: WebSocket | null = null;
  private userId: string;
  private url: string;
  private listeners: Map<string, Function[]> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  constructor(userId: string, wsUrl: string = `wss://${window.location.host}/api/ws`) {
    this.userId = userId;
    this.url = wsUrl;
  }

  /**
   * Connect to WebSocket
   */
  public connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(`${this.url}?userId=${this.userId}`);

        this.ws.onopen = () => {
          console.log('WebSocket connected');
          this.reconnectAttempts = 0;
          resolve();
        };

        this.ws.onmessage = (event) => {
          const notification = JSON.parse(event.data) as Notification;
          this.emit('notification', notification);
          this.emit(`notification:${notification.type}`, notification);
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('WebSocket disconnected');
          this.attemptReconnect();
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Attempt to reconnect with exponential backoff
   */
  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      const delay = Math.pow(2, this.reconnectAttempts) * 1000;
      console.log(`Attempting to reconnect in ${delay}ms...`);

      setTimeout(() => {
        this.reconnectAttempts++;
        this.connect().catch(console.error);
      }, delay);
    }
  }

  /**
   * Send notification through WebSocket
   */
  public send(notification: Notification): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(notification));
    } else {
      console.warn('WebSocket is not connected');
    }
  }

  /**
   * Subscribe to notifications
   */
  public on(event: string, callback: Function): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  /**
   * Unsubscribe from notifications
   */
  public off(event: string, callback: Function): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  /**
   * Emit event
   */
  private emit(event: string, data: any): void {
    const callbacks = this.listeners.get(event) || [];
    callbacks.forEach(callback => callback(data));
  }

  /**
   * Disconnect WebSocket
   */
  public disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  /**
   * Check if connected
   */
  public isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }
}

/**
 * Browser Notification Helper (for push notifications)
 */
export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    console.log('Browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
}

/**
 * Send browser notification
 */
export function sendBrowserNotification(
  notification: Notification,
  icon: string = '/icon.png'
): void {
  if (Notification.permission === 'granted') {
    new Notification(notification.title, {
      body: notification.message,
      icon,
      tag: notification.id,
      badge: icon,
      data: notification.data,
    });
  }
}

/**
 * Batch send notifications
 */
export async function sendBatchNotifications(
  notifications: Notification[]
): Promise<boolean> {
  try {
    // This would call a backend endpoint to queue notifications
    const response = await fetch('/api/notifications/batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notifications }),
    });

    return response.ok;
  } catch (error) {
    console.error('Failed to send batch notifications:', error);
    return false;
  }
}
