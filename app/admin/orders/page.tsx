'use client';

import { useState } from 'react';
import { Search, Filter, Eye, Package, Truck, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { orders } from '@/lib/mock-data';
import type { Order, OrderStatus } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const statusConfig: Record<
  OrderStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  pending: { label: 'Pending', color: 'bg-warning text-warning-foreground', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-info text-info-foreground', icon: CheckCircle2 },
  processing: { label: 'Processing', color: 'bg-secondary text-secondary-foreground', icon: Package },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-primary text-primary-foreground', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-success text-success-foreground', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', color: 'bg-destructive text-destructive-foreground', icon: XCircle },
};

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    processing: orders.filter((o) => o.status === 'processing' || o.status === 'confirmed').length,
    delivery: orders.filter((o) => o.status === 'out_for_delivery').length,
    completed: orders.filter((o) => o.status === 'delivered').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Order Management</h1>
        <p className="text-muted-foreground">Track and manage customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Orders</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-warning/10 p-2 text-warning-foreground">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold">{stats.pending}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-secondary/50 p-2 text-secondary-foreground">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Processing</p>
              <p className="text-2xl font-bold">{stats.processing}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">In Delivery</p>
              <p className="text-2xl font-bold">{stats.delivery}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-success/10 p-2 text-success">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold">{stats.completed}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1 md:max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={filterStatus}
              onValueChange={(value) => setFilterStatus(value as OrderStatus | 'all')}
            >
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="out_for_delivery">Out for Delivery</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => {
              const StatusIcon = statusConfig[order.status].icon;
              return (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-sm">{order.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium">
                        {order.customerName
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <span>{order.customerName}</span>
                    </div>
                  </TableCell>
                  <TableCell>{order.items.length} items</TableCell>
                  <TableCell className="font-medium">${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge className={cn('flex w-fit items-center gap-1', statusConfig[order.status].color)}>
                      <StatusIcon className="h-3 w-3" />
                      {statusConfig[order.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {format(order.createdAt, 'MMM d, h:mm a')}
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Order {order.id}</DialogTitle>
                          <DialogDescription>
                            Placed on {format(order.createdAt, 'MMMM d, yyyy at h:mm a')}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                          {/* Order Status */}
                          <div className="flex items-center gap-3">
                            <Badge
                              className={cn(
                                'flex items-center gap-1',
                                statusConfig[order.status].color
                              )}
                            >
                              <StatusIcon className="h-3 w-3" />
                              {statusConfig[order.status].label}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              Payment: {order.paymentMethod.replace('_', ' ')}
                            </span>
                          </div>

                          {/* Items */}
                          <div>
                            <h4 className="mb-2 font-semibold">Order Items</h4>
                            <div className="space-y-2 rounded-lg border p-3">
                              {order.items.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                      <Package className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <p className="font-medium">{item.productName}</p>
                                      <p className="text-sm text-muted-foreground">
                                        Qty: {item.quantity}
                                      </p>
                                    </div>
                                  </div>
                                  <span className="font-medium">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Summary */}
                          <div className="rounded-lg bg-muted p-4">
                            <div className="flex justify-between text-sm">
                              <span>Subtotal</span>
                              <span>${order.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Delivery Fee</span>
                              <span>
                                {order.deliveryFee > 0 ? `$${order.deliveryFee.toFixed(2)}` : 'Free'}
                              </span>
                            </div>
                            <div className="mt-2 flex justify-between border-t pt-2 font-semibold">
                              <span>Total</span>
                              <span>${order.total.toFixed(2)}</span>
                            </div>
                          </div>

                          {/* Delivery Address */}
                          <div>
                            <h4 className="mb-2 font-semibold">Delivery Address</h4>
                            <div className="rounded-lg border p-3 text-sm">
                              <p className="font-medium">{order.deliveryAddress.fullName}</p>
                              <p>{order.deliveryAddress.street}</p>
                              <p>{order.deliveryAddress.city}</p>
                              <p className="text-muted-foreground">{order.deliveryAddress.phone}</p>
                            </div>
                          </div>

                          {/* Timeline */}
                          <div>
                            <h4 className="mb-2 font-semibold">Order Timeline</h4>
                            <div className="space-y-3">
                              {order.timeline.map((event, idx) => (
                                <div key={idx} className="flex gap-3">
                                  <div className="flex flex-col items-center">
                                    <div
                                      className={cn(
                                        'flex h-8 w-8 items-center justify-center rounded-full',
                                        idx === order.timeline.length - 1
                                          ? 'bg-primary text-primary-foreground'
                                          : 'bg-muted'
                                      )}
                                    >
                                      {(() => {
                                        const Icon = statusConfig[event.status].icon;
                                        return <Icon className="h-4 w-4" />;
                                      })()}
                                    </div>
                                    {idx < order.timeline.length - 1 && (
                                      <div className="h-full w-px bg-border" />
                                    )}
                                  </div>
                                  <div className="pb-4">
                                    <p className="font-medium capitalize">
                                      {event.status.replace('_', ' ')}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {format(event.timestamp, 'MMM d, h:mm a')}
                                    </p>
                                    {event.note && (
                                      <p className="mt-1 text-sm">{event.note}</p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
