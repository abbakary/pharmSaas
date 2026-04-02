'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Package,
  Clock,
  TrendingUp,
  ShoppingCart,
  Filter,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AlertCard } from '@/components/pharmacy/alert-card';
import { alerts as mockAlerts } from '@/lib/mock-data';
import type { Alert, AlertSeverity, AlertType } from '@/lib/types';
import { toast } from 'sonner';

const alertTypeLabels: Record<AlertType, { label: string; icon: React.ElementType }> = {
  theft_suspected: { label: 'Theft Suspected', icon: ShieldAlert },
  unusual_pattern: { label: 'Unusual Pattern', icon: TrendingUp },
  low_stock: { label: 'Low Stock', icon: Package },
  expiring_soon: { label: 'Expiring Soon', icon: Clock },
  high_refund: { label: 'High Refund', icon: AlertTriangle },
  bulk_purchase: { label: 'Bulk Purchase', icon: ShoppingCart },
};

const severityColors: Record<AlertSeverity, string> = {
  low: 'bg-muted text-muted-foreground',
  medium: 'bg-warning text-warning-foreground',
  high: 'bg-orange-500 text-white',
  critical: 'bg-destructive text-destructive-foreground',
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [filterSeverity, setFilterSeverity] = useState<AlertSeverity | 'all'>('all');
  const [filterType, setFilterType] = useState<AlertType | 'all'>('all');
  const [showResolved, setShowResolved] = useState(false);

  const handleResolve = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
          ? {
              ...alert,
              isResolved: true,
              resolvedBy: 'Sarah Manager',
              resolvedAt: new Date(),
            }
          : alert
      )
    );
    toast.success('Alert resolved successfully');
  };

  const handleDismiss = (alertId: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId));
    toast.info('Alert dismissed');
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (!showResolved && alert.isResolved) return false;
    if (filterSeverity !== 'all' && alert.severity !== filterSeverity) return false;
    if (filterType !== 'all' && alert.type !== filterType) return false;
    return true;
  });

  const unresolvedAlerts = alerts.filter((a) => !a.isResolved);
  const criticalCount = unresolvedAlerts.filter((a) => a.severity === 'critical').length;
  const highCount = unresolvedAlerts.filter((a) => a.severity === 'high').length;
  const mediumCount = unresolvedAlerts.filter((a) => a.severity === 'medium').length;

  const theftAlerts = unresolvedAlerts.filter(
    (a) => a.type === 'theft_suspected' || a.type === 'bulk_purchase'
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics and Alerts</h1>
          <p className="text-muted-foreground">
            Monitor suspicious activity and manage inventory alerts
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={showResolved ? 'secondary' : 'outline'}
            onClick={() => setShowResolved(!showResolved)}
          >
            {showResolved ? <Eye className="mr-2 h-4 w-4" /> : <EyeOff className="mr-2 h-4 w-4" />}
            {showResolved ? 'Showing Resolved' : 'Show Resolved'}
          </Button>
        </div>
      </div>

      {/* Alert Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className={criticalCount > 0 ? 'border-destructive' : ''}>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-destructive/10 p-2 text-destructive">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Critical</p>
              <p className="text-2xl font-bold">{criticalCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-orange-500/10 p-2 text-orange-500">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">High Priority</p>
              <p className="text-2xl font-bold">{highCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-warning/10 p-2 text-warning-foreground">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Medium</p>
              <p className="text-2xl font-bold">{mediumCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-success/10 p-2 text-success">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resolved Today</p>
              <p className="text-2xl font-bold">{alerts.filter((a) => a.isResolved).length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Theft Detection Banner */}
      {theftAlerts.length > 0 && (
        <Card className="border-destructive bg-destructive/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-destructive p-2">
                <ShieldAlert className="h-6 w-6 text-destructive-foreground" />
              </div>
              <div>
                <CardTitle className="text-lg">Suspicious Activity Detected!</CardTitle>
                <CardDescription>
                  {theftAlerts.length} potential theft or suspicious pattern
                  {theftAlerts.length > 1 ? 's' : ''} detected
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2">
              {theftAlerts.slice(0, 2).map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between rounded-lg border border-destructive/30 bg-card p-3"
                >
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="h-5 w-5 text-destructive" />
                    <div>
                      <p className="font-medium">{alert.title}</p>
                      <p className="text-sm text-muted-foreground">{alert.productName}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="destructive" onClick={() => handleResolve(alert.id)}>
                    Review
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <TabsList>
            <TabsTrigger value="all">All Alerts</TabsTrigger>
            <TabsTrigger value="theft">Theft Alerts</TabsTrigger>
            <TabsTrigger value="stock">Stock Alerts</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <Select
              value={filterSeverity}
              onValueChange={(value) => setFilterSeverity(value as AlertSeverity | 'all')}
            >
              <SelectTrigger className="w-[140px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onResolve={handleResolve}
                onDismiss={handleDismiss}
              />
            ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle2 className="mb-4 h-12 w-12 text-success" />
                <h3 className="text-lg font-semibold">All Clear!</h3>
                <p className="text-muted-foreground">No active alerts at the moment</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="theft" className="space-y-4">
          {filteredAlerts.filter(
            (a) => a.type === 'theft_suspected' || a.type === 'bulk_purchase' || a.type === 'unusual_pattern'
          ).length > 0 ? (
            filteredAlerts
              .filter(
                (a) =>
                  a.type === 'theft_suspected' ||
                  a.type === 'bulk_purchase' ||
                  a.type === 'unusual_pattern'
              )
              .map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onResolve={handleResolve}
                  onDismiss={handleDismiss}
                />
              ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <ShieldAlert className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="text-lg font-semibold">No Theft Alerts</h3>
                <p className="text-muted-foreground">No suspicious activity detected</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="stock" className="space-y-4">
          {filteredAlerts.filter((a) => a.type === 'low_stock' || a.type === 'expiring_soon')
            .length > 0 ? (
            filteredAlerts
              .filter((a) => a.type === 'low_stock' || a.type === 'expiring_soon')
              .map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onResolve={handleResolve}
                  onDismiss={handleDismiss}
                />
              ))
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Package className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="text-lg font-semibold">Stock Healthy</h3>
                <p className="text-muted-foreground">All products are well-stocked</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
