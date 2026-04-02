'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Minus, Plus, Trash2, ShoppingCart, ArrowRight, Package, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/lib/cart-store';
import { cn } from '@/lib/utils';

export default function CartPage() {
  const router = useRouter();
  const { items, subtotal, deliveryFee, total, updateQuantity, removeItem, clearCart } =
    useCartStore();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-16">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted">
          <ShoppingCart className="h-12 w-12 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-center text-muted-foreground">
          Browse our products and add items to your cart
        </p>
        <Button className="mt-6" asChild>
          <Link href="/shop">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 pb-32">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive"
          onClick={clearCart}
        >
          <Trash2 className="mr-1 h-4 w-4" />
          Clear
        </Button>
      </div>

      <p className="mt-1 text-muted-foreground">{items.length} items</p>

      {/* Cart Items */}
      <div className="mt-4 space-y-4">
        {items.map((item) => (
          <Card key={item.product.id}>
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Package className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <Link
                    href={`/shop/product/${item.product.id}`}
                    className="line-clamp-2 font-medium hover:underline"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{item.product.manufacturer}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-bold text-primary">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Delivery Info */}
      <Card className="mt-6">
        <CardContent className="flex items-center gap-3 p-4">
          <Truck className={cn('h-5 w-5', deliveryFee === 0 ? 'text-success' : 'text-muted-foreground')} />
          <div>
            <p className="font-medium">
              {deliveryFee === 0 ? 'Free Delivery!' : `Delivery Fee: $${deliveryFee.toFixed(2)}`}
            </p>
            {deliveryFee > 0 && (
              <p className="text-sm text-muted-foreground">
                Add ${(50 - subtotal).toFixed(2)} more for free delivery
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="mt-4">
        <CardContent className="p-4">
          <h2 className="font-semibold">Order Summary</h2>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className={deliveryFee === 0 ? 'text-success' : ''}>
                {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-20 left-0 right-0 border-t bg-card p-4 md:bottom-0">
        <Button className="w-full" size="lg" onClick={() => router.push('/shop/checkout')}>
          Proceed to Checkout
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
