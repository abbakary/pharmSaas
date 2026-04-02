'use client';

import { useState } from 'react';
import {
  Search,
  Plus,
  Grid3X3,
  List,
  Filter,
  Package,
  AlertCircle,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { products, getStockSummary, getInventoryByProduct } from '@/lib/mock-data';
import type { ProductCategory } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const categories: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'medicines', label: 'Medicines' },
  { value: 'cosmetics', label: 'Cosmetics' },
  { value: 'vitamins', label: 'Vitamins' },
  { value: 'personal_care', label: 'Personal Care' },
  { value: 'baby_care', label: 'Baby Care' },
  { value: 'first_aid', label: 'First Aid' },
];

const statusConfig = {
  in_stock: { label: 'In Stock', color: 'bg-success text-success-foreground', icon: CheckCircle2 },
  low_stock: { label: 'Low Stock', color: 'bg-warning text-warning-foreground', icon: AlertCircle },
  out_of_stock: { label: 'Out of Stock', color: 'bg-destructive text-destructive-foreground', icon: Package },
  expiring_soon: { label: 'Expiring Soon', color: 'bg-orange-500 text-white', icon: Clock },
};

export default function InventoryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const stockSummary = getStockSummary('p1');

  const filteredProducts = stockSummary.filter((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return false;

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getProductDetails = (productId: string) => {
    return products.find((p) => p.id === productId);
  };

  const selectedProductDetails = selectedProduct
    ? {
        product: getProductDetails(selectedProduct),
        stock: stockSummary.find((s) => s.productId === selectedProduct),
        batches: getInventoryByProduct(selectedProduct),
      }
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">
            Manage your products, stock levels, and batch information
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Products</p>
              <p className="text-2xl font-bold">{stockSummary.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-success/10 p-2 text-success">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">In Stock</p>
              <p className="text-2xl font-bold">
                {stockSummary.filter((s) => s.status === 'in_stock').length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-warning/10 p-2 text-warning-foreground">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Low Stock</p>
              <p className="text-2xl font-bold">
                {stockSummary.filter((s) => s.status === 'low_stock').length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="rounded-lg bg-orange-500/10 p-2 text-orange-500">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Expiring Soon</p>
              <p className="text-2xl font-bold">
                {stockSummary.filter((s) => s.status === 'expiring_soon').length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative flex-1 md:max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select
                value={selectedCategory}
                onValueChange={(value) => setSelectedCategory(value as ProductCategory | 'all')}
              >
                <SelectTrigger className="w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'grid' | 'list')}>
              <TabsList>
                <TabsTrigger value="grid">
                  <Grid3X3 className="h-4 w-4" />
                </TabsTrigger>
                <TabsTrigger value="list">
                  <List className="h-4 w-4" />
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Product Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((item) => {
            const product = getProductDetails(item.productId);
            if (!product) return null;
            const StatusIcon = statusConfig[item.status].icon;

            return (
              <Dialog key={item.productId}>
                <DialogTrigger asChild>
                  <Card
                    className="cursor-pointer transition-all hover:shadow-md"
                    onClick={() => setSelectedProduct(item.productId)}
                  >
                    <CardContent className="p-4">
                      <div className="mb-3 flex aspect-square items-center justify-center rounded-lg bg-muted">
                        <Package className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="line-clamp-2 font-medium">{product.name}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{product.manufacturer}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                          <Badge
                            className={cn('flex items-center gap-1', statusConfig[item.status].color)}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {item.totalStock} units
                          </Badge>
                        </div>
                        {product.requiresPrescription && (
                          <Badge variant="outline" className="text-xs">
                            Prescription Required
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{product.name}</DialogTitle>
                    <DialogDescription>{product.description}</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Price</p>
                        <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Cost Price</p>
                        <p className="text-lg font-bold">${product.costPrice.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Category</p>
                        <p className="font-medium capitalize">{product.category.replace('_', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Manufacturer</p>
                        <p className="font-medium">{product.manufacturer}</p>
                      </div>
                      {product.dosage && (
                        <div className="col-span-2">
                          <p className="text-sm text-muted-foreground">Dosage</p>
                          <p className="font-medium">{product.dosage}</p>
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="mb-2 font-semibold">Batch Information</h4>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Batch No</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Expiry Date</TableHead>
                            <TableHead>Supplier</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {item.batches.map((batch) => (
                            <TableRow key={batch.id}>
                              <TableCell className="font-mono text-sm">{batch.batchNo}</TableCell>
                              <TableCell>{batch.quantity}</TableCell>
                              <TableCell>{format(batch.expiryDate, 'MMM d, yyyy')}</TableCell>
                              <TableCell>{batch.supplier}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((item) => {
                const product = getProductDetails(item.productId);
                if (!product) return null;
                const StatusIcon = statusConfig[item.status].icon;

                return (
                  <TableRow key={item.productId}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <Package className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.manufacturer}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize">{product.category.replace('_', ' ')}</TableCell>
                    <TableCell>${product.price.toFixed(2)}</TableCell>
                    <TableCell>{item.totalStock} units</TableCell>
                    <TableCell>
                      <Badge className={cn('flex w-fit items-center gap-1', statusConfig[item.status].color)}>
                        <StatusIcon className="h-3 w-3" />
                        {statusConfig[item.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
