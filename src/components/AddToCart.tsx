"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

export default function AddToCart({ product }: { product: Product }) {
  const { add, close } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);

  if (!product.inStock) {
    return (
      <button
        disabled
        className="mt-8 w-full cursor-not-allowed bg-line py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-soft"
      >
        Bientôt disponible
      </button>
    );
  }

  function buyNow() {
    add(product, qty);
    close();
    router.push("/commande");
  }

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex h-13 w-full items-center justify-between border border-line sm:w-auto sm:justify-start">
        <button
          aria-label="Diminuer"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="flex h-full w-12 items-center justify-center text-ink transition-colors hover:bg-cloud"
        >
          <Minus className="h-4 w-4" strokeWidth={2} />
        </button>
        <span className="w-12 text-center font-semibold tabular-nums">{qty}</span>
        <button
          aria-label="Augmenter"
          onClick={() => setQty((q) => q + 1)}
          className="flex h-full w-12 items-center justify-center text-ink transition-colors hover:bg-cloud"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>

      <button
        onClick={() => add(product, qty)}
        className="group flex h-13 w-full items-center justify-center gap-2.5 bg-brand px-7 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-brand-dark sm:w-auto sm:flex-1"
      >
        <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.8} />
        Ajouter au panier
      </button>

      <button
        onClick={buyNow}
        className="flex h-13 items-center justify-center border border-ink px-7 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
      >
        Acheter
      </button>
    </div>
  );
}
