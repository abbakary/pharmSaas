'use client';

import { useState } from 'react';
import { SuperAdminSidebar } from '@/components/pharmacy/super-admin-sidebar';
import { AdminHeader } from '@/components/pharmacy/admin-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { KpiCard } from '@/components/pharmacy/kpi-card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Calendar,
  Download,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Store,
  Users,
} from 'lucide-react';
import { platformAnalytics } from '@/lib/mock-data';

export default function SuperAdminAnalyticsPage() {
  const [dateRange, setDateRange] = useState('month');

  // Revenue trend data
  const revenueTrendData = [
    { date: 'Week 1', revenue: 85000, orders: 1245 },
    { date: 'Week 2', revenue: 92000, orders: 1342 },
    { date: 'Week 3', revenue: 78000, orders: 1145 },
    { date: 'Week 4', revenue: 132500, orders: 1896 },
  ];

  // Pharmacy performance comparison
  const pharmacyComparison = platformAnalytics.pharmacyPerformance.map(p => ({
    name: p.pharmacyName.split(' ')[0],
    revenue: p.revenue,
    orders: p.orders,
  }));

  // Revenue distribution
  const revenueDistribution = [
    { name: 'HealthFirst', value: 125750, color: '#0d9488' },
    { name: 'CarePlus', value: 156200, color: '#06b6d4' },
    { name: 'MediCare', value: 105550, color: '#f59e0b' },
  ];

  const colors = ['#0d9488', '#06b6d4', '#f59e0b'];

  return (
    <div className="flex h-screen bg-gray-50">
      <SuperAdminSidebar activeRoute="analytics" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader title="Platform Analytics" />

        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Platform Analytics
                </h1>
                <p className="text-gray-600 mt-1">
                  View performance across all pharmacies
                </p>
              </div>

              <div className="flex gap-3">
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="week">Last 7 Days</option>
                  <option value="month">Last 30 Days</option>
                  <option value="quarter">Last 90 Days</option>
                  <option value="year">Last Year</option>
                </select>

                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <KpiCard
                icon={<Store className="w-6 h-6" />}
                title="Total Pharmacies"
                value={platformAnalytics.totalPharmacies}
                subtitle={`${platformAnalytics.activePharmacies} active`}
                trend={0}
              />
              <KpiCard
                icon={<DollarSign className="w-6 h-6" />}
                title="Platform Revenue"
                value={`$${(platformAnalytics.totalRevenue / 1000).toFixed(0)}K`}
                subtitle="From all pharmacies"
                trend={12.5}
              />
              <KpiCard
                icon={<ShoppingCart className="w-6 h-6" />}
                title="Total Orders"
                value={platformAnalytics.totalOrders.toLocaleString()}
                subtitle="Across platform"
                trend={8.3}
              />
              <KpiCard
                icon={<Users className="w-6 h-6" />}
                title="Active Customers"
                value="4,892"
                subtitle="Unique users"
                trend={15.2}
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Revenue Trend */}
              <Card className="lg:col-span-2 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Revenue Trend
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => `$${value}`} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#0d9488"
                      strokeWidth={2}
                      dot={{ fill: '#0d9488', r: 4 }}
                      name="Revenue ($)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Revenue Distribution */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Revenue by Pharmacy
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={revenueDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => (
                        <tspan
                          x="0"
                          dy="0"
                          fontSize="12"
                          fill="#666"
                        >
                          {name}: ${(value / 1000).toFixed(0)}K
                        </tspan>
                      )}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {revenueDistribution.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={colors[index % colors.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `$${value}`} />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Pharmacy Comparison */}
            <Card className="mb-8 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Pharmacy Performance Comparison
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={pharmacyComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Bar
                    yAxisId="left"
                    dataKey="revenue"
                    fill="#0d9488"
                    name="Revenue ($)"
                  />
                  <Bar
                    yAxisId="right"
                    dataKey="orders"
                    fill="#06b6d4"
                    name="Orders"
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Pharmacy Performance Table */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Detailed Pharmacy Performance
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Pharmacy
                      </th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">
                        Revenue
                      </th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">
                        Orders
                      </th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">
                        Growth
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Trend
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {platformAnalytics.pharmacyPerformance.map(pharmacy => (
                      <tr
                        key={pharmacy.pharmacyId}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-4 px-4 text-gray-900 font-medium">
                          {pharmacy.pharmacyName}
                        </td>
                        <td className="py-4 px-4 text-right text-gray-900 font-medium">
                          ${pharmacy.revenue.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-right text-gray-600">
                          {pharmacy.orders.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <span
                            className={`font-medium ${
                              pharmacy.growth > 0
                                ? 'text-green-600'
                                : 'text-red-600'
                            }`}
                          >
                            {pharmacy.growth > 0 ? '+' : ''}
                            {pharmacy.growth.toFixed(1)}%
                          </span>
                        </td>
                        <td className="py-4 px-4 text-left">
                          <div className="flex items-center gap-1">
                            {pharmacy.growth > 0 ? (
                              <>
                                <TrendingUp className="w-4 h-4 text-green-600" />
                                <span className="text-xs text-green-600">
                                  Up
                                </span>
                              </>
                            ) : (
                              <>
                                <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                                <span className="text-xs text-red-600">
                                  Down
                                </span>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
