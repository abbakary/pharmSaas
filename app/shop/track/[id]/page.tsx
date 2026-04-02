'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ShopHeader } from '@/components/shop/shop-header';
import { BottomNav } from '@/components/shop/bottom-nav';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { orders } from '@/lib/mock-data';
import {
  ChevronLeft,
  MapPin,
  Phone,
  Truck,
  CheckCircle,
  Clock,
  Package,
  AlertCircle,
  MessageCircle,
  Phone as PhoneIcon,
} from 'lucide-react';

const statusConfig: Record<
  string,
  { label: string; color: string; icon: React.ReactNode }
> = {
  pending: {
    label: 'Pending',
    color: 'bg-yellow-100 text-yellow-800',
    icon: <Clock className="w-5 h-5" />,
  },
  confirmed: {
    label: 'Confirmed',
    color: 'bg-blue-100 text-blue-800',
    icon: <CheckCircle className="w-5 h-5" />,
  },
  processing: {
    label: 'Processing',
    color: 'bg-purple-100 text-purple-800',
    icon: <Package className="w-5 h-5" />,
  },
  out_for_delivery: {
    label: 'Out for Delivery',
    color: 'bg-orange-100 text-orange-800',
    icon: <Truck className="w-5 h-5" />,
  },
  delivered: {
    label: 'Delivered',
    color: 'bg-green-100 text-green-800',
    icon: <CheckCircle className="w-5 h-5" />,
  },
};

export default function TrackOrderPage() {
  const params = useParams();
  const orderId = params.id as string;

  // Get order from mock data
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <ShopHeader />
        <main className="max-w-4xl mx-auto px-4 py-12">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Order Not Found
            </h1>
            <p className="text-gray-600 mb-6">
              The order you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link href="/shop">Back to Shop</Link>
            </Button>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  const status = statusConfig[order.status];
  const currentStepIndex = Object.keys(statusConfig).indexOf(order.status);
  const isDelivered = order.status === 'delivered';

  return (
    <div className="min-h-screen bg-gray-50">
      <ShopHeader />

      <main className="max-w-4xl mx-auto px-4 py-6 pb-28">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/shop/orders"
            className="flex items-center text-teal-600 hover:text-teal-700 mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Orders</span>
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Track Your Order
          </h1>
          <p className="text-gray-600">Order #{order.id.toUpperCase()}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status Card */}
            <Card className="p-8 bg-gradient-to-r from-teal-50 to-blue-50">
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`p-4 rounded-full ${status.color}`}
                >
                  {status.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {status.label}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    Est. delivery: {order.estimatedDelivery.toLocaleDateString()}
                  </p>
                </div>
              </div>

              {order.status === 'out_for_delivery' && (
                <div className="bg-white rounded-lg p-4 border-2 border-teal-200">
                  <p className="text-sm font-medium text-gray-900 mb-2">
                    🚚 Your package is on its way!
                  </p>
                  <p className="text-sm text-gray-600">
                    Driver will arrive within the estimated time window.
                  </p>
                </div>
              )}
            </Card>

            {/* Timeline */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Delivery Timeline
              </h3>

              <div className="space-y-6">
                {order.timeline.map((event, idx) => {
                  const isCompleted = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  const eventStatus = statusConfig[event.status];

                  return (
                    <div key={idx} className="relative">
                      {/* Timeline connector */}
                      {idx < order.timeline.length - 1 && (
                        <div
                          className={`absolute left-4 top-16 w-1 h-12 ${
                            isCompleted ? 'bg-teal-600' : 'bg-gray-300'
                          }`}
                        />
                      )}

                      {/* Timeline item */}
                      <div className="flex gap-4">
                        {/* Dot */}
                        <div className="flex-shrink-0">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              isCompleted
                                ? 'bg-teal-600 text-white'
                                : isCurrent
                                  ? 'bg-white border-2 border-teal-600'
                                  : 'bg-gray-200'
                            }`}
                          >
                            {isCompleted && !isCurrent && (
                              <CheckCircle className="w-5 h-5" />
                            )}
                            {isCurrent && (
                              <div className="w-3 h-3 bg-teal-600 rounded-full" />
                            )}
                          </div>
                        </div>

                        {/* Content */}
                        <div className={`flex-1 pt-0.5`}>
                          <div className="flex items-center gap-2 mb-1">
                            <h4
                              className={`font-semibold ${
                                isCompleted
                                  ? 'text-gray-900'
                                  : 'text-gray-600'
                              }`}
                            >
                              {eventStatus?.label}
                            </h4>
                            {isCurrent && (
                              <Badge className="bg-teal-100 text-teal-800">
                                In progress
                              </Badge>
                            )}
                          </div>

                          <p className="text-sm text-gray-600">
                            {event.timestamp.toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>

                          {event.note && (
                            <div className="mt-2 bg-gray-50 rounded-lg p-3 border border-gray-200">
                              <p className="text-sm text-gray-700">
                                {event.note}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Items Card */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Order Items
              </h3>

              <div className="space-y-4">
                {order.items.map(item => (
                  <div
                    key={item.productId}
                    className="flex gap-4 pb-4 border-b last:pb-0 last:border-0"
                  >
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">
                        {item.productName}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-medium text-gray-900 mt-2">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Delivery Info */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Delivery Address
              </h3>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-gray-900">
                      {order.deliveryAddress.fullName}
                    </p>
                    <p className="text-gray-600">
                      {order.deliveryAddress.street}
                    </p>
                    <p className="text-gray-600">
                      {order.deliveryAddress.city}
                    </p>
                    {order.deliveryAddress.landmark && (
                      <p className="text-gray-500 text-xs mt-1">
                        📍 {order.deliveryAddress.landmark}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            {/* Order Summary */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Order Summary
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">
                    ${order.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="font-medium">
                    ${order.deliveryFee.toFixed(2)}
                  </span>
                </div>
                <div className="border-t pt-3 flex justify-between font-semibold text-base">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </Card>

            {/* Contact Card */}
            {order.status === 'out_for_delivery' && (
              <Card className="p-6 bg-teal-50 border-teal-200">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Need Help?
                </h3>

                <div className="space-y-3">
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat with Support
                  </Button>
                  <Button variant="outline" className="w-full">
                    <PhoneIcon className="w-4 h-4 mr-2" />
                    Call Us
                  </Button>
                </div>
              </Card>
            )}

            {isDelivered && (
              <Card className="p-6 bg-green-50 border-green-200">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Order Delivered! 🎉
                </h3>

                <div className="space-y-3">
                  <Button className="w-full bg-teal-600 hover:bg-teal-700">
                    Rate Order
                  </Button>
                  <Button variant="outline" className="w-full">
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
