"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { CATEGORIES, formatDA, PRODUCTS } from "@/lib/products";
import { useSearch } from "@/components/SearchProvider";

export default function SearchOverlay() {
  const { isOpen, close } = useSearch();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      // focus after the enter animation begins
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) =>
      `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    close();
    router.push(`/boutique?q=${encodeURIComponent(q)}`);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[70] bg-ink/50"
          />
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-[70] bg-white"
          >
            <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
              <form
                onSubmit={submit}
                className="flex items-center gap-3 border-b-2 border-ink pb-3"
              >
                <Search className="h-5 w-5 shrink-0 text-ink-soft" strokeWidth={1.8} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher un produit, une marque…"
                  className="w-full bg-transparent text-lg text-ink outline-none placeholder:text-ink-soft"
                />
                <button
                  type="button"
                  aria-label="Fermer la recherche"
                  onClick={close}
                  className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-brand"
                >
                  <X className="h-6 w-6" strokeWidth={1.8} />
                </button>
              </form>

              <div className="max-h-[60vh] overflow-y-auto py-4">
                {query.trim() === "" ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                      Catégories populaires
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CATEGORIES.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/boutique?categorie=${c.slug}`}
                          onClick={close}
                          className="border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : results.length === 0 ? (
                  <p className="py-8 text-center text-sm text-ink-soft">
                    Aucun résultat pour «&nbsp;{query}&nbsp;».
                  </p>
                ) : (
                  <ul>
                    {results.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/produit/${p.slug}`}
                          onClick={close}
                          className="flex items-center gap-4 border-b border-line py-3 transition-colors hover:bg-cloud"
                        >
                          <span className="relative h-14 w-14 shrink-0 overflow-hidden border border-line bg-cloud">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-ink">
                              {p.name}
                            </span>
                            <span className="text-xs text-ink-soft">
                              {p.brand} · {p.category}
                            </span>
                          </span>
                          <span className="font-display text-sm font-extrabold text-brand">
                            {formatDA(p.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button
                        onClick={submit}
                        className="group mt-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:text-brand"
                      >
                        Voir tous les résultats
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
