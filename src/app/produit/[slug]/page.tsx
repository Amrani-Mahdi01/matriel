import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Banknote, ChevronRight, ShieldCheck, Truck } from "lucide-react";
import {
  formatDA,
  getProduct,
  PRODUCTS,
  relatedProducts,
  slugForCategory,
} from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return {
    title: product
      ? `${product.name} — ÉlectroDZ`
      : "Produit introuvable — ÉlectroDZ",
    description: product?.description,
  };
}

const TRUST = [
  { icon: Truck, label: "Livraison 58 wilayas" },
  { icon: Banknote, label: "Paiement à la livraison" },
  { icon: ShieldCheck, label: "Garantie officielle" },
];

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product);
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <main>
      {/* Breadcrumb */}
      <div className="border-b border-line bg-white">
        <nav className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-4 text-xs text-ink-soft sm:px-6">
          <Link href="/" className="shrink-0 hover:text-brand">
            Accueil
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link
            href={`/boutique?categorie=${slugForCategory(product.category)}`}
            className="shrink-0 hover:text-brand"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="min-w-0 flex-1 truncate text-ink">{product.name}</span>
        </nav>
      </div>

      {/* Product */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <ProductGallery
          images={product.images}
          alt={product.name}
          discount={discount}
        />

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            {product.brand} · {product.category}
          </p>
          <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-3 text-sm text-ink-soft">
            {product.rating.toLocaleString("fr-FR")}/5 · {product.reviews} avis ·{" "}
            {product.inStock ? (
              <span className="font-medium text-brand">En stock</span>
            ) : (
              <span className="font-medium text-ink-soft">
                Bientôt disponible
              </span>
            )}
          </p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-3xl font-extrabold text-brand">
              {formatDA(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-lg text-ink-soft line-through">
                {formatDA(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="mt-6 max-w-prose text-sm leading-relaxed text-ink-soft">
            {product.description}
          </p>

          <AddToCart product={product} />

          {/* Trust */}
          <div className="mt-8 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
            {TRUST.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-3 bg-white px-4 py-4"
              >
                <t.icon className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.7} />
                <span className="text-xs font-medium text-ink">{t.label}</span>
              </div>
            ))}
          </div>

          {/* Specs */}
          <div className="mt-8">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.1em] text-ink">
              Caractéristiques
            </h2>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-3">
                  <dt className="text-sm text-ink-soft">{s.label}</dt>
                  <dd className="text-sm font-medium text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="border-t border-line bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Vous aimerez aussi
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
