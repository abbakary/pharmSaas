'use client';

import { useState } from 'react';
import { SuperAdminSidebar } from '@/components/pharmacy/super-admin-sidebar';
import { AdminHeader } from '@/components/pharmacy/admin-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  MapPin,
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  Download,
  Filter,
} from 'lucide-react';
import { locationHotspots } from '@/lib/mock-data';

export default function SuperAdminLocationsPage() {
  const [selectedHotspot, setSelectedHotspot] = useState(
    locationHotspots[0] || null
  );

  // Geoheat map data (simplified grid representation)
  const heatmapGrid = [
    [1, 2, 3, 4, 3],
    [2, 5, 8, 7, 4],
    [3, 8, 9, 8, 5],
    [4, 7, 8, 6, 3],
    [3, 4, 5, 4, 2],
  ];

  const getHeatmapColor = (intensity: number) => {
    if (intensity >= 8) return 'bg-red-600';
    if (intensity >= 6) return 'bg-orange-500';
    if (intensity >= 4) return 'bg-yellow-400';
    if (intensity >= 2) return 'bg-blue-400';
    return 'bg-blue-200';
  };

  // Top performing areas
  const topAreas = locationHotspots
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  // Area growth data
  const areaGrowthData = locationHotspots.map(hotspot => ({
    area: hotspot.area,
    orders: hotspot.orderCount,
    revenue: hotspot.revenue / 1000,
  }));

  return (
    <div className="flex h-screen bg-gray-50">
      <SuperAdminSidebar activeRoute="locations" />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader title="Location Intelligence" />

        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Location Intelligence
                </h1>
                <p className="text-gray-600 mt-1">
                  Analyze customer distribution and delivery hotspots
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Heatmap */}
              <Card className="lg:col-span-2 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Customer Density Heatmap
                </h3>

                <div className="bg-gray-100 rounded-lg p-6 mb-4">
                  <div className="flex justify-center gap-1 mb-4">
                    {heatmapGrid.map((row, rowIdx) => (
                      <div key={rowIdx} className="flex flex-col gap-1">
                        {row.map((intensity, colIdx) => (
                          <div
                            key={`${rowIdx}-${colIdx}`}
                            className={`w-12 h-12 rounded transition-all hover:scale-110 cursor-pointer ${getHeatmapColor(
                              intensity
                            )}`}
                            title={`Intensity: ${intensity}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center justify-center gap-6 text-sm mt-6">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-200 rounded" />
                      <span>Low</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-blue-400 rounded" />
                      <span>Medium</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-yellow-400 rounded" />
                      <span>High</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-orange-500 rounded" />
                      <span>Very High</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-red-600 rounded" />
                      <span>Critical</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Total Coverage Area</p>
                    <p className="text-2xl font-bold text-gray-900">5 zones</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Peak Demand Area</p>
                    <p className="text-2xl font-bold text-teal-600">Downtown</p>
                  </div>
                </div>
              </Card>

              {/* Hotspot Details */}
              <div className="space-y-6">
                {selectedHotspot && (
                  <Card className="p-6 bg-gradient-to-br from-teal-50 to-blue-50">
                    <h3 className="font-semibold text-gray-900 mb-4">
                      {selectedHotspot.area}
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600">Orders</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {selectedHotspot.orderCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">
                          ${selectedHotspot.revenue.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Avg Order Value</p>
                        <p className="text-2xl font-bold text-gray-900">
                          ${(
                            selectedHotspot.revenue /
                            selectedHotspot.orderCount
                          ).toFixed(2)}
                        </p>
                      </div>

                      <div className="pt-4 border-t">
                        <p className="text-xs text-gray-600 mb-2">
                          Coordinates
                        </p>
                        <p className="text-sm text-gray-900 font-mono">
                          {selectedHotspot.lat.toFixed(4)}°N
                        </p>
                        <p className="text-sm text-gray-900 font-mono">
                          {selectedHotspot.lng.toFixed(4)}°W
                        </p>
                      </div>
                    </div>

                    <Button className="w-full mt-4" variant="outline">
                      <MapPin className="w-4 h-4 mr-2" />
                      View on Map
                    </Button>
                  </Card>
                )}

                <Card className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Hotspot Zones
                  </h4>

                  <div className="space-y-2">
                    {locationHotspots.map(hotspot => (
                      <button
                        key={hotspot.id}
                        onClick={() => setSelectedHotspot(hotspot)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          selectedHotspot?.id === hotspot.id
                            ? 'bg-teal-100 border border-teal-600'
                            : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-gray-900">
                              {hotspot.area}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              {hotspot.orderCount} orders
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            ${(hotspot.revenue / 1000).toFixed(0)}K
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </Card>
              </div>
            </div>

            {/* Area Performance Chart */}
            <Card className="mb-8 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Performance by Area
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={areaGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="area" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Bar
                    yAxisId="left"
                    dataKey="revenue"
                    fill="#0d9488"
                    name="Revenue ($K)"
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

            {/* Top Areas Table */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Top Performing Areas
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Area
                      </th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">
                        Orders
                      </th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">
                        Revenue
                      </th>
                      <th className="text-right py-3 px-4 font-semibold text-gray-900">
                        Avg Order Value
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">
                        Rank
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {topAreas.map((hotspot, idx) => (
                      <tr
                        key={hotspot.id}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-4 px-4 text-gray-900 font-medium">
                          {hotspot.area}
                        </td>
                        <td className="py-4 px-4 text-right text-gray-600">
                          {hotspot.orderCount.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-right text-gray-900 font-medium">
                          ${hotspot.revenue.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-right text-gray-600">
                          ${(hotspot.revenue / hotspot.orderCount).toFixed(2)}
                        </td>
                        <td className="py-4 px-4 text-left">
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-teal-100 text-teal-600 rounded-full font-semibold text-sm">
                            {idx + 1}
                          </span>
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
