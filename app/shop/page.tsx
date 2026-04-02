'use client';

import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/shop/product-card';
import { products } from '@/lib/mock-data';
import type { ProductCategory } from '@/lib/types';
import { Pill, Sparkles, Heart, Baby, Shield, Droplets } from 'lucide-react';

const categories: { value: ProductCategory | 'all'; label: string; icon: React.ElementType }[] = [
  { value: 'all', label: 'All', icon: Sparkles },
  { value: 'medicines', label: 'Medicines', icon: Pill },
  { value: 'cosmetics', label: 'Cosmetics', icon: Sparkles },
  { value: 'vitamins', label: 'Vitamins', icon: Heart },
  { value: 'personal_care', label: 'Personal Care', icon: Droplets },
  { value: 'baby_care', label: 'Baby Care', icon: Baby },
  { value: 'first_aid', label: 'First Aid', icon: Shield },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-6 p-4">
      {/* Hero Banner */}
      <Card className="overflow-hidden bg-gradient-to-r from-primary to-secondary">
        <CardContent className="flex flex-col items-start justify-center p-6 text-primary-foreground md:p-8">
          <h1 className="text-2xl font-bold md:text-3xl">Welcome to SmartPharm</h1>
          <p className="mt-2 text-primary-foreground/80">
            Your health, delivered. Fast and reliable pharmacy delivery.
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-full bg-primary-foreground/20 px-4 py-2 text-sm">
            <Shield className="h-4 w-4" />
            Free delivery on orders over $50
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <div>
        <h2 className="mb-3 text-lg font-semibold">Shop by Category</h2>
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-3 pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.value;
              return (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`flex flex-col items-center gap-2 rounded-xl p-3 transition-all ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      isActive ? 'bg-primary-foreground/20' : 'bg-card'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-medium">{category.label}</span>
                </button>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* Featured Products */}
      {selectedCategory === 'all' && (
        <div>
          <h2 className="mb-3 text-lg font-semibold">Featured Products</h2>
          <ScrollArea className="w-full">
            <div className="flex gap-4 pb-2">
              {featuredProducts.map((product) => (
                <div key={product.id} className="w-[160px] shrink-0 md:w-[200px]">
                  <ProductCard product={product} compact />
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      )}

      {/* Product Grid */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {selectedCategory === 'all'
              ? 'All Products'
              : categories.find((c) => c.value === selectedCategory)?.label}
          </h2>
          <span className="text-sm text-muted-foreground">
            {filteredProducts.length} products
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
