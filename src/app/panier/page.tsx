"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatDA } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

// Frais de livraison à partir de — calculés selon le mode (domicile / stop desk)
// choisi à l'étape commande.
const SHIPPING_FROM = 400;

export default function PanierPage() {
  const { items, subtotal, setQty, remove, clear } = useCart();

  const total = subtotal;

  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-5 px-4 py-24 text-center sm:px-6">
        <ShoppingBag className="h-12 w-12 text-line" strokeWidth={1.3} />
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink">
          Votre panier est vide
        </h1>
        <p className="max-w-sm text-sm text-ink-soft">
          Parcourez notre catalogue et trouvez l&apos;électroménager qu&apos;il
          vous faut, au meilleur prix.
        </p>
        <Link
          href="/boutique"
          className="mt-2 inline-flex items-center gap-2 bg-brand px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
        >
          Découvrir la boutique
          <ArrowRight className="h-4 w-4" />
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Mon panier
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        {items.length} article{items.length > 1 ? "s" : ""} dans votre panier
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Items */}
        <div className="border border-line">
          {items.map((item) => (
            <div
              key={item.product.slug}
              className="flex gap-4 border-b border-line p-4 last:border-b-0 sm:p-5"
            >
              <Link
                href={`/produit/${item.product.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden border border-line bg-cloud sm:h-28 sm:w-28"
              >
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-soft">
                      {item.product.brand} · {item.product.category}
                    </p>
                    <Link
                      href={`/produit/${item.product.slug}`}
                      className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-ink hover:text-brand"
                    >
                      {item.product.name}
                    </Link>
                  </div>
                  <button
                    aria-label="Retirer"
                    onClick={() => remove(item.product.slug)}
                    className="text-ink-soft transition-colors hover:text-brand"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>

                <div className="mt-auto flex items-end justify-between pt-3">
                  <div className="flex items-center border border-line">
                    <button
                      aria-label="Diminuer"
                      onClick={() => setQty(item.product.slug, item.qty - 1)}
                      className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-cloud"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      aria-label="Augmenter"
                      onClick={() => setQty(item.product.slug, item.qty + 1)}
                      className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-cloud"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-base font-extrabold text-ink">
                      {formatDA(item.product.price * item.qty)}
                    </p>
                    {item.qty > 1 && (
                      <p className="text-xs text-ink-soft">
                        {formatDA(item.product.price)} / unité
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between p-4 sm:p-5">
            <button
              onClick={clear}
              className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-soft transition-colors hover:text-brand"
            >
              Vider le panier
            </button>
            <Link
              href="/boutique"
              className="text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:text-brand"
            >
              Continuer mes achats
            </Link>
          </div>
        </div>

        {/* Summary */}
        <aside className="h-fit border border-line p-5 lg:sticky lg:top-28">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.1em] text-ink">
            Récapitulatif
          </h2>
          <dl className="mt-4 space-y-3 border-b border-line pb-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Sous-total</dt>
              <dd className="font-medium text-ink">{formatDA(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Livraison</dt>
              <dd className="font-medium text-ink">
                Dès {formatDA(SHIPPING_FROM)}
              </dd>
            </div>
            <p className="text-xs text-ink-soft">
              Frais calculés à la commande selon le mode (domicile ou stop desk).
            </p>
          </dl>
          <div className="flex items-baseline justify-between py-4">
            <span className="text-sm font-semibold text-ink">
              Total <span className="font-normal text-ink-soft">(hors livraison)</span>
            </span>
            <span className="font-display text-2xl font-extrabold text-brand">
              {formatDA(total)}
            </span>
          </div>
          <Link
            href="/commande"
            className="flex w-full items-center justify-center gap-2 bg-brand py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
          >
            Passer la commande
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-center text-xs text-ink-soft">
            Paiement à la livraison disponible
          </p>
        </aside>
      </div>
    </main>
  );
}
