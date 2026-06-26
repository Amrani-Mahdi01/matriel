"use client";

import { CartProvider } from "@/components/CartProvider";
import { SearchProvider } from "@/components/SearchProvider";
import CartDrawer from "@/components/CartDrawer";
import SearchOverlay from "@/components/SearchOverlay";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <SearchProvider>
        {children}
        <CartDrawer />
        <SearchOverlay />
      </SearchProvider>
    </CartProvider>
  );
}
