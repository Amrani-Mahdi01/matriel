"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { formatDA, type Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const href = `/produit/${product.slug}`;

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;

  return (
    <article className="group flex h-full flex-col border border-line bg-white">
      <Link
        href={href}
        className="relative block aspect-square overflow-hidden bg-cloud"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-0 top-0 bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            -{discount}%
          </span>
        )}
        {product.badge && (
          <span className="absolute left-0 top-7 bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-white/70 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
            Bientôt disponible
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="truncate text-[11px] font-medium uppercase tracking-[0.1em] text-ink-soft">
          {product.brand} · {product.category}
        </p>
        <Link
          href={href}
          className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug text-ink transition-colors hover:text-brand"
        >
          {product.name}
        </Link>
        <p className="mt-1.5 text-xs text-ink-soft">
          {product.rating.toLocaleString("fr-FR")}/5 · {product.reviews} avis
        </p>

        <div className="mt-3 mb-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-display text-base font-extrabold text-brand sm:text-lg">
            {formatDA(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-ink-soft line-through sm:text-sm">
              {formatDA(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          onClick={() => add(product)}
          disabled={!product.inStock}
          className="mt-auto flex w-full items-center justify-center gap-2 whitespace-nowrap bg-ink py-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 hover:bg-brand disabled:cursor-not-allowed disabled:bg-line disabled:text-ink-soft sm:text-[12px] sm:tracking-[0.08em]"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.8} />
          {product.inStock ? (
            <>
              <span className="sm:hidden">Ajouter</span>
              <span className="hidden sm:inline">Ajouter au panier</span>
            </>
          ) : (
            "Indisponible"
          )}
        </button>
      </div>
    </article>
  );
}
