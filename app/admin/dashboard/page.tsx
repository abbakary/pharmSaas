'use client';

import { DollarSign, ShoppingCart, Package, AlertTriangle, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { KpiCard } from '@/components/pharmacy/kpi-card';
import { AlertCard } from '@/components/pharmacy/alert-card';
import { analyticsData, orders, alerts } from '@/lib/mock-data';
import { format } from 'date-fns';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Link from 'next/link';

const statusColors: Record<string, string> = {
  pending: 'bg-warning text-warning-foreground',
  confirmed: 'bg-info text-info-foreground',
  processing: 'bg-secondary text-secondary-foreground',
  out_for_delivery: 'bg-primary text-primary-foreground',
  delivered: 'bg-success text-success-foreground',
  cancelled: 'bg-destructive text-destructive-foreground',
};

export default function DashboardPage() {
  const recentOrders = orders.slice(0, 5);
  const unresolvedAlerts = alerts.filter((a) => !a.isResolved).slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here is an overview of your pharmacy.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/analytics">
            <TrendingUp className="mr-2 h-4 w-4" />
            View Full Analytics
          </Link>
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Revenue"
          value={`$${analyticsData.totalRevenue.toLocaleString()}`}
          change={analyticsData.revenueGrowth}
          trend="up"
          icon={<DollarSign className="h-6 w-6" />}
        />
        <KpiCard
          title="Total Orders"
          value={analyticsData.totalOrders.toLocaleString()}
          change={analyticsData.orderGrowth}
          trend="up"
          icon={<ShoppingCart className="h-6 w-6" />}
        />
        <KpiCard
          title="Products"
          value={analyticsData.totalProducts}
          icon={<Package className="h-6 w-6" />}
        />
        <KpiCard
          title="Active Alerts"
          value={alerts.filter((a) => !a.isResolved).length}
          icon={<AlertTriangle className="h-6 w-6" />}
          className={unresolvedAlerts.some((a) => a.severity === 'critical') ? 'border-destructive' : ''}
        />
      </div>

      {/* Charts and Alerts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sales Trend Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sales Trends</CardTitle>
            <CardDescription>Daily revenue for the last 14 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.dailySales}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => format(new Date(value), 'MMM d')}
                    className="text-xs"
                  />
                  <YAxis
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    className="text-xs"
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-card p-3 shadow-lg">
                            <p className="text-sm font-medium">
                              {format(new Date(payload[0].payload.date), 'MMM d, yyyy')}
                            </p>
                            <p className="text-lg font-bold text-primary">
                              ${payload[0].value?.toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {payload[0].payload.orders} orders
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Alerts</CardTitle>
              <CardDescription>Requires attention</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/alerts">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {unresolvedAlerts.length > 0 ? (
              unresolvedAlerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} compact />
              ))
            ) : (
              <p className="py-8 text-center text-muted-foreground">No active alerts</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Orders and Top Products Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest customer orders</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/orders">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
                      {order.customerName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="font-medium">{order.customerName}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.items.length} items - ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <Badge className={statusColors[order.status]}>
                    {order.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
            <CardDescription>Best performers this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analyticsData.topProducts.slice(0, 5)}
                  layout="vertical"
                  margin={{ left: 0, right: 16 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal className="stroke-muted" />
                  <XAxis type="number" tickFormatter={(value) => `${value}`} className="text-xs" />
                  <YAxis
                    type="category"
                    dataKey="productName"
                    width={140}
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) =>
                      value.length > 18 ? `${value.substring(0, 18)}...` : value
                    }
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-card p-3 shadow-lg">
                            <p className="text-sm font-medium">{payload[0].payload.productName}</p>
                            <p className="text-lg font-bold text-primary">
                              {payload[0].value?.toLocaleString()} units
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ${payload[0].payload.revenue.toLocaleString()} revenue
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="unitsSold" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
