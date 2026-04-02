'use client';

import { Building2, DollarSign, ShoppingCart, TrendingUp, TrendingDown, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { KpiCard } from '@/components/pharmacy/kpi-card';
import { platformAnalytics, pharmacies } from '@/lib/mock-data';
import Link from 'next/link';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cn } from '@/lib/utils';

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Platform Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of all pharmacy tenants and platform performance
          </p>
        </div>
        <Button asChild>
          <Link href="/super-admin/pharmacies">
            <Building2 className="mr-2 h-4 w-4" />
            Manage Pharmacies
          </Link>
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total Pharmacies"
          value={platformAnalytics.totalPharmacies}
          icon={<Building2 className="h-6 w-6" />}
        />
        <KpiCard
          title="Active Pharmacies"
          value={platformAnalytics.activePharmacies}
          icon={<Building2 className="h-6 w-6" />}
          change={10}
          trend="up"
        />
        <KpiCard
          title="Platform Revenue"
          value={`$${(platformAnalytics.totalRevenue / 1000).toFixed(0)}k`}
          icon={<DollarSign className="h-6 w-6" />}
          change={15.2}
          trend="up"
        />
        <KpiCard
          title="Total Orders"
          value={platformAnalytics.totalOrders.toLocaleString()}
          icon={<ShoppingCart className="h-6 w-6" />}
          change={8.5}
          trend="up"
        />
      </div>

      {/* Pharmacy Performance Chart */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pharmacy Performance</CardTitle>
            <CardDescription>Revenue comparison across all pharmacies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformAnalytics.pharmacyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="pharmacyName"
                    tickFormatter={(value) =>
                      value.length > 15 ? `${value.substring(0, 15)}...` : value
                    }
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
                            <p className="text-sm font-medium">{payload[0].payload.pharmacyName}</p>
                            <p className="text-lg font-bold text-primary">
                              ${payload[0].value?.toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {payload[0].payload.orders.toLocaleString()} orders
                            </p>
                            <div
                              className={cn(
                                'mt-1 flex items-center gap-1 text-xs',
                                payload[0].payload.growth > 0 ? 'text-success' : 'text-destructive'
                              )}
                            >
                              {payload[0].payload.growth > 0 ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {payload[0].payload.growth}% growth
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Location Hotspots */}
        <Card>
          <CardHeader>
            <CardTitle>Location Hotspots</CardTitle>
            <CardDescription>Top delivery areas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {platformAnalytics.locationInsights.slice(0, 5).map((location, idx) => (
              <div
                key={location.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold',
                      idx === 0
                        ? 'bg-primary text-primary-foreground'
                        : idx === 1
                        ? 'bg-secondary text-secondary-foreground'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-medium">{location.area}</p>
                    <p className="text-sm text-muted-foreground">{location.orderCount} orders</p>
                  </div>
                </div>
                <span className="font-semibold">${(location.revenue / 1000).toFixed(1)}k</span>
              </div>
            ))}
            <Button variant="outline" className="w-full" asChild>
              <Link href="/super-admin/locations">
                <MapPin className="mr-2 h-4 w-4" />
                View All Locations
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Pharmacies List */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>All Pharmacies</CardTitle>
            <CardDescription>Manage your pharmacy tenants</CardDescription>
          </div>
          <Button size="sm" asChild>
            <Link href="/super-admin/pharmacies">View All</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pharmacies.map((pharmacy) => {
              const performance = platformAnalytics.pharmacyPerformance.find(
                (p) => p.pharmacyId === pharmacy.id
              );
              return (
                <div
                  key={pharmacy.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{pharmacy.name}</h3>
                        <Badge variant={pharmacy.isActive ? 'default' : 'secondary'}>
                          {pharmacy.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{pharmacy.address}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">
                      ${(performance?.revenue || 0).toLocaleString()}
                    </p>
                    <div
                      className={cn(
                        'flex items-center justify-end gap-1 text-sm',
                        (performance?.growth || 0) > 0 ? 'text-success' : 'text-destructive'
                      )}
                    >
                      {(performance?.growth || 0) > 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      {performance?.growth || 0}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
