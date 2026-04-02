'use client';

import Link from 'next/link';
import { Plus, Package, FileWarning } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/types';
import { useCartStore } from '@/lib/cart-store';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (product.requiresPrescription) {
      toast.error('This product requires a prescription');
      return;
    }
    
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  if (compact) {
    return (
      <Link href={`/shop/product/${product.id}`}>
        <Card className="h-full transition-all hover:shadow-md">
          <CardContent className="p-3">
            <div className="mb-2 flex aspect-square items-center justify-center rounded-lg bg-muted">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="line-clamp-2 text-sm font-medium">{product.name}</h3>
            <div className="mt-1 flex items-center justify-between">
              <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                onClick={handleAddToCart}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/shop/product/${product.id}`}>
      <Card className="h-full overflow-hidden transition-all hover:shadow-md">
        <CardContent className="p-0">
          <div className="relative aspect-square bg-muted">
            <div className="flex h-full items-center justify-center">
              <Package className="h-16 w-16 text-muted-foreground" />
            </div>
            {product.requiresPrescription && (
              <Badge
                variant="destructive"
                className="absolute left-2 top-2 flex items-center gap-1"
              >
                <FileWarning className="h-3 w-3" />
                Rx
              </Badge>
            )}
          </div>
          <div className="p-4">
            <p className="text-xs text-muted-foreground capitalize">
              {product.category.replace('_', ' ')}
            </p>
            <h3 className="mt-1 line-clamp-2 font-medium">{product.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {product.description}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
              <Button
                size="sm"
                onClick={handleAddToCart}
                disabled={product.requiresPrescription}
              >
                <Plus className="mr-1 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
