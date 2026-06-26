"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatDA } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

export default function CartDrawer() {
  const { items, subtotal, count, isOpen, close, remove, setQty } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-ink/50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col bg-white"
          >
            {/* Header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-brand" strokeWidth={1.8} />
                <span className="font-display text-sm font-extrabold uppercase tracking-[0.08em] text-ink">
                  Panier ({count})
                </span>
              </div>
              <button
                aria-label="Fermer"
                onClick={close}
                className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-brand"
              >
                <X className="h-6 w-6" strokeWidth={1.8} />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag className="h-10 w-10 text-line" strokeWidth={1.4} />
                <p className="text-sm text-ink-soft">Votre panier est vide.</p>
                <button
                  onClick={close}
                  className="bg-ink px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand"
                >
                  Continuer mes achats
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto">
                  {items.map((item) => (
                    <div
                      key={item.product.slug}
                      className="flex gap-4 border-b border-line p-5"
                    >
                      <Link
                        href={`/produit/${item.product.slug}`}
                        onClick={close}
                        className="relative h-20 w-20 shrink-0 overflow-hidden border border-line bg-cloud"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/produit/${item.product.slug}`}
                            onClick={close}
                            className="line-clamp-2 text-sm font-medium leading-snug text-ink hover:text-brand"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            aria-label="Retirer"
                            onClick={() => remove(item.product.slug)}
                            className="text-ink-soft transition-colors hover:text-brand"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.8} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center border border-line">
                            <button
                              aria-label="Diminuer"
                              onClick={() =>
                                setQty(item.product.slug, item.qty - 1)
                              }
                              className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-cloud"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              aria-label="Augmenter"
                              onClick={() =>
                                setQty(item.product.slug, item.qty + 1)
                              }
                              className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-cloud"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                          </div>
                          <span className="font-display text-sm font-extrabold text-ink">
                            {formatDA(item.product.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="shrink-0 border-t border-line p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ink-soft">Sous-total</span>
                    <span className="font-display text-lg font-extrabold text-ink">
                      {formatDA(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    Livraison calculée à la commande · Paiement à la livraison
                    disponible.
                  </p>
                  <Link
                    href="/commande"
                    onClick={close}
                    className="mt-4 flex w-full items-center justify-center bg-brand py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
                  >
                    Passer la commande
                  </Link>
                  <Link
                    href="/panier"
                    onClick={close}
                    className="mt-2 flex w-full items-center justify-center border border-ink py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    Voir le panier
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
