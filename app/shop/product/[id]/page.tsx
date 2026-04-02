'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Minus, Plus, Package, ShoppingCart, FileWarning, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { products } from '@/lib/mock-data';
import { useCartStore } from '@/lib/cart-store';
import { toast } from 'sonner';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center p-8">
        <Package className="mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="text-xl font-semibold">Product not found</h1>
        <Button className="mt-4" onClick={() => router.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.requiresPrescription) {
      toast.error('This product requires a prescription');
      return;
    }
    addItem(product, quantity);
    toast.success(`${quantity} x ${product.name} added to cart`);
  };

  return (
    <div className="pb-24">
      {/* Back Button */}
      <div className="sticky top-0 z-10 bg-background p-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      {/* Product Image */}
      <div className="flex aspect-square items-center justify-center bg-muted">
        <Package className="h-32 w-32 text-muted-foreground" />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground capitalize">
              {product.category.replace('_', ' ')}
            </p>
            <h1 className="mt-1 text-2xl font-bold">{product.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{product.manufacturer}</p>
          </div>
          {product.requiresPrescription && (
            <Badge variant="destructive" className="flex shrink-0 items-center gap-1">
              <FileWarning className="h-3 w-3" />
              Prescription Required
            </Badge>
          )}
        </div>

        <div className="mt-4">
          <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
        </div>

        <Separator className="my-4" />

        {/* Description */}
        <div>
          <h2 className="font-semibold">Description</h2>
          <p className="mt-2 text-muted-foreground">{product.description}</p>
        </div>

        {/* Dosage */}
        {product.dosage && (
          <Card className="mt-4">
            <CardContent className="flex items-start gap-3 p-4">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">Recommended Dosage</p>
                <p className="text-sm text-muted-foreground">{product.dosage}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <Separator className="my-4" />

        {/* Quantity Selector */}
        <div className="flex items-center justify-between">
          <span className="font-medium">Quantity</span>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center text-lg font-semibold">{quantity}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Total */}
        <div className="mt-4 flex items-center justify-between rounded-lg bg-muted p-4">
          <span className="text-muted-foreground">Total</span>
          <span className="text-2xl font-bold">${(product.price * quantity).toFixed(2)}</span>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-20 left-0 right-0 border-t bg-card p-4 md:bottom-0">
        <Button
          className="w-full"
          size="lg"
          onClick={handleAddToCart}
          disabled={product.requiresPrescription}
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          {product.requiresPrescription ? 'Prescription Required' : 'Add to Cart'}
        </Button>
      </div>
    </div>
  );
}
