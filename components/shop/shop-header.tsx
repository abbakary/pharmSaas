'use client';

import Link from 'next/link';
import { Search, ShoppingCart, MapPin, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/lib/cart-store';

interface ShopHeaderProps {
  showSearch?: boolean;
}

export function ShopHeader({ showSearch = true }: ShopHeaderProps) {
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <div className="flex items-center justify-between p-4">
        <Link href="/shop" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Pill className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="hidden md:block">
            <span className="font-bold text-primary">SmartPharm</span>
          </div>
        </Link>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="hidden sm:inline">Deliver to:</span>
          <span className="font-medium text-foreground">Downtown</span>
        </div>

        <Link href="/shop/cart" className="relative hidden md:block">
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center bg-destructive p-0 text-xs text-destructive-foreground"
              >
                {itemCount > 9 ? '9+' : itemCount}
              </Badge>
            )}
          </Button>
        </Link>
      </div>

      {showSearch && (
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search medicines, vitamins, cosmetics..."
              className="pl-9"
            />
          </div>
        </div>
      )}
    </header>
  );
}
