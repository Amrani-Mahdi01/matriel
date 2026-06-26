"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, categoryBySlug, PRODUCTS, type Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort((a, b) =>
  a.localeCompare(b, "fr")
);

const SORTS: { value: string; label: string }[] = [
  { value: "pertinence", label: "Pertinence" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
  { value: "note", label: "Meilleures notes" },
  { value: "remise", label: "Plus grosses remises" },
];

const PRICE_RANGES: { value: string; label: string; min: number; max: number }[] =
  [
    { value: "0-50000", label: "Moins de 50 000 DA", min: 0, max: 50000 },
    { value: "50000-100000", label: "50 000 – 100 000 DA", min: 50000, max: 100000 },
    { value: "100000-999999999", label: "Plus de 100 000 DA", min: 100000, max: Infinity },
  ];

const RATINGS: { value: string; label: string }[] = [
  { value: "4.5", label: "4,5 et plus" },
  { value: "4", label: "4 et plus" },
];

function discountOf(p: Product) {
  return p.oldPrice ? 1 - p.price / p.oldPrice : 0;
}

export default function BoutiqueClient() {
  const sp = useSearchParams();
  const router = useRouter();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categorie = sp.get("categorie") ?? "";
  const q = sp.get("q") ?? "";
  const tri = sp.get("tri") ?? "pertinence";
  const prix = sp.get("prix") ?? "";
  const note = sp.get("note") ?? "";
  const stock = sp.get("stock") ?? "";
  const marques = (sp.get("marque") ?? "").split(",").filter(Boolean);

  const activeCategory = categorie ? categoryBySlug(categorie) : undefined;

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(sp.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/boutique${params.toString() ? `?${params}` : ""}`, {
      scroll: false,
    });
  }

  function toggleMarque(brand: string) {
    const set = new Set(marques);
    if (set.has(brand)) set.delete(brand);
    else set.add(brand);
    setParam("marque", Array.from(set).join(","));
  }

  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const products = useMemo(() => {
    let list = [...PRODUCTS];

    if (categorie) {
      const cat = categoryBySlug(categorie);
      if (cat) list = list.filter((p) => p.category === cat);
    }
    if (q) {
      const needle = q.toLowerCase();
      list = list.filter((p) =>
        `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(needle)
      );
    }
    if (marques.length) list = list.filter((p) => marques.includes(p.brand));

    const range = PRICE_RANGES.find((r) => r.value === prix);
    if (range) list = list.filter((p) => p.price >= range.min && p.price < range.max);

    if (note) list = list.filter((p) => p.rating >= Number(note));
    if (stock === "1") list = list.filter((p) => p.inStock);

    switch (tri) {
      case "prix-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "prix-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "note":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "remise":
        list.sort((a, b) => discountOf(b) - discountOf(a));
        break;
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categorie, q, marques.join(","), prix, note, stock, tri]);

  // Active filter chips
  const chips: { label: string; onRemove: () => void }[] = [];
  if (activeCategory)
    chips.push({ label: activeCategory, onRemove: () => setParam("categorie", "") });
  marques.forEach((b) =>
    chips.push({ label: b, onRemove: () => toggleMarque(b) })
  );
  if (prix)
    chips.push({
      label: PRICE_RANGES.find((r) => r.value === prix)?.label ?? "Prix",
      onRemove: () => setParam("prix", ""),
    });
  if (note)
    chips.push({
      label: `Note ${RATINGS.find((r) => r.value === note)?.label ?? note}`,
      onRemove: () => setParam("note", ""),
    });
  if (stock === "1")
    chips.push({ label: "En stock", onRemove: () => setParam("stock", "") });
  if (q) chips.push({ label: `« ${q} »`, onRemove: () => setParam("q", "") });

  const activeCount = chips.length;
  const title = activeCategory ?? (q ? `Résultats pour « ${q} »` : "Boutique");

  const filters = (
    <div className="space-y-7">
      <FilterSection title="Catégories">
        <SingleOption
          label="Toutes les catégories"
          active={!categorie}
          onClick={() => setParam("categorie", "")}
        />
        {CATEGORIES.map((c) => (
          <SingleOption
            key={c.slug}
            label={c.name}
            active={categorie === c.slug}
            onClick={() => setParam("categorie", categorie === c.slug ? "" : c.slug)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Marques">
        <div className="max-h-56 space-y-0.5 overflow-y-auto pr-1">
          {BRANDS.map((b) => (
            <label
              key={b}
              className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              <input
                type="checkbox"
                checked={marques.includes(b)}
                onChange={() => toggleMarque(b)}
                className="h-4 w-4 accent-[var(--color-brand)]"
              />
              {b}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Prix">
        <SingleOption
          label="Tous les prix"
          active={!prix}
          onClick={() => setParam("prix", "")}
        />
        {PRICE_RANGES.map((r) => (
          <SingleOption
            key={r.value}
            label={r.label}
            active={prix === r.value}
            onClick={() => setParam("prix", prix === r.value ? "" : r.value)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Note minimale">
        <SingleOption
          label="Toutes les notes"
          active={!note}
          onClick={() => setParam("note", "")}
        />
        {RATINGS.map((r) => (
          <SingleOption
            key={r.value}
            label={r.label}
            active={note === r.value}
            onClick={() => setParam("note", note === r.value ? "" : r.value)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Disponibilité">
        <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink">
          <input
            type="checkbox"
            checked={stock === "1"}
            onChange={() => setParam("stock", stock === "1" ? "" : "1")}
            className="h-4 w-4 accent-[var(--color-brand)]"
          />
          En stock uniquement
        </label>
      </FilterSection>
    </div>
  );

  return (
    <main>
      {/* Page header */}
      <div className="border-b border-line bg-cloud">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Catalogue
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            {products.length} produit{products.length > 1 ? "s" : ""} disponible
            {products.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid lg:grid-cols-[250px_1fr]">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.1em] text-ink">
                Filtres
              </h2>
              {activeCount > 0 && (
                <button
                  onClick={() => router.push("/boutique")}
                  className="text-xs font-medium uppercase tracking-wide text-ink-soft transition-colors hover:text-brand"
                >
                  Tout effacer
                </button>
              )}
            </div>
            {filters}
          </div>
        </aside>

        {/* Main */}
        <div>
          {/* Toolbar */}
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-line pb-4">
            <button
              onClick={() => setFiltersOpen(true)}
              className="inline-flex items-center gap-2 border border-line px-4 py-2.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.8} />
              Filtres
              {activeCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center bg-brand px-1 text-[11px] font-bold text-white">
                  {activeCount}
                </span>
              )}
            </button>

            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="hidden text-ink-soft sm:inline">Trier&nbsp;:</span>
              <select
                value={tri}
                onChange={(e) => setParam("tri", e.target.value)}
                className="border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Active filter chips */}
          {chips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {chips.map((chip, i) => (
                <button
                  key={`${chip.label}-${i}`}
                  onClick={chip.onRemove}
                  className="group inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  {chip.label}
                  <X className="h-3.5 w-3.5 text-ink-soft transition-colors group-hover:text-brand" />
                </button>
              ))}
              <button
                onClick={() => router.push("/boutique")}
                className="text-xs font-medium uppercase tracking-wide text-ink-soft transition-colors hover:text-brand"
              >
                Tout effacer
              </button>
            </div>
          )}

          {/* Grid */}
          {products.length === 0 ? (
            <div className="border border-line py-20 text-center">
              <p className="text-sm text-ink-soft">
                Aucun produit ne correspond à votre recherche.
              </p>
              <button
                onClick={() => router.push("/boutique")}
                className="mt-4 inline-flex bg-ink px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setFiltersOpen(false)}
              className="fixed inset-0 z-[60] bg-ink/50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-[60] flex w-[86%] max-w-sm flex-col bg-white lg:hidden"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
                <span className="font-display text-sm font-extrabold uppercase tracking-[0.08em] text-ink">
                  Filtres {activeCount > 0 && `(${activeCount})`}
                </span>
                <button
                  aria-label="Fermer"
                  onClick={() => setFiltersOpen(false)}
                  className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-brand"
                >
                  <X className="h-6 w-6" strokeWidth={1.8} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{filters}</div>
              <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line p-4">
                <button
                  onClick={() => router.push("/boutique")}
                  className="border border-ink py-3.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  Effacer
                </button>
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="bg-brand py-3.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
                >
                  Voir {products.length} résultat{products.length > 1 ? "s" : ""}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line pt-5 first:border-t-0 first:pt-0">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
        {title}
      </h3>
      {children}
    </div>
  );
}

function SingleOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`block w-full py-1.5 text-left text-sm transition-colors hover:text-brand ${
        active ? "font-semibold text-brand" : "text-ink-soft"
      }`}
    >
      {label}
    </button>
  );
}
