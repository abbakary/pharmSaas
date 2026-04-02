'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Alert } from '@/lib/types';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Package, 
  Clock, 
  TrendingUp,
  ShoppingCart,
  CheckCircle2,
  X
} from 'lucide-react';
import { format } from 'date-fns';

interface AlertCardProps {
  alert: Alert;
  onResolve?: (alertId: string) => void;
  onDismiss?: (alertId: string) => void;
  compact?: boolean;
}

const alertIcons = {
  theft_suspected: ShieldAlert,
  unusual_pattern: TrendingUp,
  low_stock: Package,
  expiring_soon: Clock,
  high_refund: AlertTriangle,
  bulk_purchase: ShoppingCart,
};

const severityColors = {
  low: 'bg-muted text-muted-foreground',
  medium: 'bg-warning/10 text-warning-foreground border-warning/30',
  high: 'bg-orange-500/10 text-orange-600 border-orange-500/30',
  critical: 'bg-destructive/10 text-destructive border-destructive/30',
};

const severityBadgeColors = {
  low: 'bg-muted text-muted-foreground',
  medium: 'bg-warning text-warning-foreground',
  high: 'bg-orange-500 text-white',
  critical: 'bg-destructive text-destructive-foreground',
};

export function AlertCard({ alert, onResolve, onDismiss, compact = false }: AlertCardProps) {
  const Icon = alertIcons[alert.type] || AlertTriangle;

  if (compact) {
    return (
      <div
        className={cn(
          'flex items-center gap-3 rounded-lg border p-3',
          severityColors[alert.severity]
        )}
      >
        <Icon className="h-5 w-5 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{alert.title}</p>
          <p className="truncate text-xs opacity-80">{alert.productName}</p>
        </div>
        <Badge variant="secondary" className={cn('shrink-0', severityBadgeColors[alert.severity])}>
          {alert.severity}
        </Badge>
      </div>
    );
  }

  return (
    <Card
      className={cn(
        'relative overflow-hidden border-l-4 transition-all hover:shadow-md',
        alert.severity === 'critical' && 'border-l-destructive',
        alert.severity === 'high' && 'border-l-orange-500',
        alert.severity === 'medium' && 'border-l-warning',
        alert.severity === 'low' && 'border-l-muted-foreground'
      )}
    >
      {alert.isResolved && (
        <div className="absolute inset-0 flex items-center justify-center bg-card/80">
          <div className="flex items-center gap-2 rounded-full bg-success/20 px-4 py-2 text-success">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-medium">Resolved</span>
          </div>
        </div>
      )}
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'rounded-lg p-2',
              alert.severity === 'critical' && 'bg-destructive/10 text-destructive',
              alert.severity === 'high' && 'bg-orange-500/10 text-orange-500',
              alert.severity === 'medium' && 'bg-warning/10 text-warning-foreground',
              alert.severity === 'low' && 'bg-muted text-muted-foreground'
            )}
          >
            <Icon className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-semibold">{alert.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{alert.message}</p>
              </div>
              <Badge className={cn(severityBadgeColors[alert.severity])}>{alert.severity}</Badge>
            </div>
            {alert.productName && (
              <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Package className="h-4 w-4" />
                <span>{alert.productName}</span>
              </div>
            )}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {format(alert.createdAt, 'MMM d, yyyy h:mm a')}
              </span>
              {!alert.isResolved && (
                <div className="flex gap-2">
                  {onDismiss && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDismiss(alert.id)}
                      className="h-8 px-2"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                  {onResolve && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onResolve(alert.id)}
                      className="h-8"
                    >
                      <CheckCircle2 className="mr-1 h-4 w-4" />
                      Resolve
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
