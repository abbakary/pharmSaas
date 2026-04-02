import { ShopHeader } from '@/components/shop/shop-header';
import { BottomNav } from '@/components/shop/bottom-nav';
import { Toaster } from '@/components/ui/sonner';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <ShopHeader />
      <main className="mx-auto max-w-7xl">{children}</main>
      <BottomNav />
      <Toaster position="top-center" />
    </div>
  );
}
