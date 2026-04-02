'use client';

import { useState } from 'react';
import {
  Building2,
  Plus,
  Search,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Power,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { pharmacies, platformAnalytics } from '@/lib/mock-data';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function PharmaciesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPharmacies = pharmacies.filter((pharmacy) =>
    pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleStatus = (pharmacyId: string, currentStatus: boolean) => {
    toast.success(`Pharmacy ${currentStatus ? 'deactivated' : 'activated'} successfully`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Pharmacy Management</h1>
          <p className="text-muted-foreground">
            Manage all pharmacy tenants on the platform
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Pharmacy
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Pharmacy</DialogTitle>
              <DialogDescription>
                Create a new pharmacy tenant on the platform
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Pharmacy Name</label>
                <Input placeholder="Enter pharmacy name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="contact@pharmacy.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>
                <Input placeholder="+1 234 567 8900" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Address</label>
                <Input placeholder="Enter full address" />
              </div>
              <Button className="w-full" onClick={() => toast.success('Pharmacy created successfully')}>
                Create Pharmacy
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search pharmacies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pharmacy Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPharmacies.map((pharmacy) => {
          const performance = platformAnalytics.pharmacyPerformance.find(
            (p) => p.pharmacyId === pharmacy.id
          );

          return (
            <Card key={pharmacy.id} className="relative overflow-hidden">
              {!pharmacy.isActive && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-card/80">
                  <Badge variant="secondary" className="text-lg">Inactive</Badge>
                </div>
              )}
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{pharmacy.name}</CardTitle>
                      <Badge variant={pharmacy.isActive ? 'default' : 'outline'} className="mt-1">
                        {pharmacy.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        View Dashboard
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => handleToggleStatus(pharmacy.id, pharmacy.isActive)}
                        className={pharmacy.isActive ? 'text-destructive' : 'text-success'}
                      >
                        <Power className="mr-2 h-4 w-4" />
                        {pharmacy.isActive ? 'Deactivate' : 'Activate'}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{pharmacy.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{pharmacy.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>{pharmacy.email}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-muted p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                      <p className="text-lg font-bold">
                        ${(performance?.revenue || 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Orders</p>
                      <p className="text-lg font-bold">{performance?.orders || 0}</p>
                    </div>
                    <div
                      className={cn(
                        'flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
                        (performance?.growth || 0) > 0
                          ? 'bg-success/10 text-success'
                          : 'bg-destructive/10 text-destructive'
                      )}
                    >
                      {(performance?.growth || 0) > 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {performance?.growth || 0}%
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Created {format(pharmacy.createdAt, 'MMM d, yyyy')}</span>
                  <span>
                    Theft Detection:{' '}
                    <span className={pharmacy.settings.enableTheftDetection ? 'text-success' : 'text-muted-foreground'}>
                      {pharmacy.settings.enableTheftDetection ? 'On' : 'Off'}
                    </span>
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
