'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShopHeader } from '@/components/shop/shop-header';
import { BottomNav } from '@/components/shop/bottom-nav';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { orders } from '@/lib/mock-data';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  DollarSign,
  Package,
  CheckCircle,
  Truck,
  AlertCircle,
} from 'lucide-react';

// Customer orders (mock - in real app would be based on logged-in user)
const customerOrders = orders.filter(o => o.customerId === 'c1');

const statusConfig: Record<
  string,
  { label: string; color: string; icon: React.ReactNode }
> = {
  pending: {
    label: 'Pending',
    color: 'bg-yellow-100 text-yellow-800',
    icon: <Clock className="w-4 h-4" />,
  },
  confirmed: {
    label: 'Confirmed',
    color: 'bg-blue-100 text-blue-800',
    icon: <CheckCircle className="w-4 h-4" />,
  },
  processing: {
    label: 'Processing',
    color: 'bg-purple-100 text-purple-800',
    icon: <Package className="w-4 h-4" />,
  },
  out_for_delivery: {
    label: 'Out for Delivery',
    color: 'bg-orange-100 text-orange-800',
    icon: <Truck className="w-4 h-4" />,
  },
  delivered: {
    label: 'Delivered',
    color: 'bg-green-100 text-green-800',
    icon: <CheckCircle className="w-4 h-4" />,
  },
  cancelled: {
    label: 'Cancelled',
    color: 'bg-red-100 text-red-800',
    icon: <AlertCircle className="w-4 h-4" />,
  },
};

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState(customerOrders[0] || null);
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredOrders =
    filterStatus === 'all'
      ? customerOrders
      : customerOrders.filter(o => o.status === filterStatus);

  return (
    <div className="min-h-screen bg-gray-50">
      <ShopHeader />

      <main className="max-w-6xl mx-auto px-4 py-6 pb-28">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/shop"
            className="flex items-center text-teal-600 hover:text-teal-700 mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Shop</span>
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Orders</h1>
          <p className="text-gray-600">
            View and track all your pharmacy orders
          </p>
        </div>

        {/* Status Filter */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          <Button
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('all')}
          >
            All Orders ({customerOrders.length})
          </Button>
          {Object.entries(statusConfig).map(([status, config]) => {
            const count = customerOrders.filter(
              o => o.status === status
            ).length;
            return (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
              >
                {config.label} ({count})
              </Button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-2 space-y-4">
            {filteredOrders.length > 0 ? (
              filteredOrders.map(order => {
                const status = statusConfig[order.status];
                return (
                  <Card
                    key={order.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">
                              Order #{order.id.toUpperCase()}
                            </h3>
                            <Badge className={status.color}>
                              {status.icon}
                              <span className="ml-1">{status.label}</span>
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            {order.createdAt.toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-gray-900">
                            ${order.total.toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-600">
                            {order.items.length} items
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{order.deliveryAddress.city}</span>
                        </div>
                        <div className="text-right text-gray-600">
                          Est. delivery:{' '}
                          {order.estimatedDelivery.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {order.items.slice(0, 2).map(item => (
                          <div key={item.productId} className="text-sm">
                            <p className="font-medium text-gray-900">
                              {item.productName}
                            </p>
                            <p className="text-gray-600">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        ))}
                      </div>

                      {order.items.length > 2 && (
                        <p className="text-sm text-gray-600 mb-4">
                          +{order.items.length - 2} more items
                        </p>
                      )}

                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(order);
                        }}
                      >
                        View Details
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </Card>
                );
              })
            ) : (
              <Card className="p-8 text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No orders found</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setFilterStatus('all')}
                >
                  View All Orders
                </Button>
              </Card>
            )}
          </div>

          {/* Order Details */}
          <div className="lg:col-span-1">
            {selectedOrder && (
              <Card className="p-6 sticky top-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Order Details
                </h3>

                <div className="space-y-4">
                  {/* Status Timeline */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">
                      Status
                    </h4>
                    <div className="space-y-3">
                      {selectedOrder.timeline.map((event, idx) => {
                        const isCurrent =
                          idx === selectedOrder.timeline.length - 1;
                        return (
                          <div
                            key={idx}
                            className={`flex gap-3 ${
                              isCurrent ? 'opacity-100' : 'opacity-60'
                            }`}
                          >
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-3 h-3 rounded-full ${
                                  isCurrent
                                    ? 'bg-teal-600'
                                    : 'bg-gray-300'
                                }`}
                              />
                              {idx < selectedOrder.timeline.length - 1 && (
                                <div className="w-0.5 h-8 bg-gray-300" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">
                                {statusConfig[event.status]?.label}
                              </p>
                              <p className="text-xs text-gray-600">
                                {event.timestamp.toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </p>
                              {event.note && (
                                <p className="text-xs text-gray-500 mt-1">
                                  {event.note}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <hr />

                  {/* Items */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">
                      Items
                    </h4>
                    <div className="space-y-2">
                      {selectedOrder.items.map(item => (
                        <div
                          key={item.productId}
                          className="flex gap-2 text-sm"
                        >
                          <img
                            src={item.image}
                            alt={item.productName}
                            className="w-10 h-10 rounded object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">
                              {item.productName}
                            </p>
                            <p className="text-xs text-gray-600">
                              x{item.quantity} @ ${item.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <hr />

                  {/* Summary */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">
                        ${selectedOrder.subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery Fee</span>
                      <span className="font-medium">
                        ${selectedOrder.deliveryFee.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-semibold border-t pt-2">
                      <span>Total</span>
                      <span>${selectedOrder.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <hr />

                  {/* Delivery Info */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">
                      Delivery Address
                    </h4>
                    <p className="text-sm text-gray-600">
                      {selectedOrder.deliveryAddress.fullName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedOrder.deliveryAddress.street}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedOrder.deliveryAddress.city}
                    </p>
                    {selectedOrder.deliveryAddress.landmark && (
                      <p className="text-sm text-gray-500 mt-1">
                        Near: {selectedOrder.deliveryAddress.landmark}
                      </p>
                    )}
                    <p className="text-sm text-gray-600 mt-2">
                      {selectedOrder.deliveryAddress.phone}
                    </p>
                  </div>

                  <Button className="w-full" variant="outline">
                    Repeat Order
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
