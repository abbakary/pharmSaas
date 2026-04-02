'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingCart, Package, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/lib/cart-store';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/shop', icon: Home, label: 'Home' },
  { href: '/shop/search', icon: Search, label: 'Search' },
  { href: '/shop/cart', icon: ShoppingCart, label: 'Cart', showBadge: true },
  { href: '/shop/orders', icon: Package, label: 'Orders' },
  { href: '/shop/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/shop' && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div className="relative">
                <item.icon className="h-5 w-5" />
                {item.showBadge && itemCount > 0 && (
                  <Badge
                    className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center bg-destructive p-0 text-[10px] text-destructive-foreground"
                  >
                    {itemCount > 9 ? '9+' : itemCount}
                  </Badge>
                )}
              </div>
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
