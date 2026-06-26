import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { CATEGORIES } from "@/lib/products";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
        Erreur 404
      </p>
      <p className="mt-4 font-display text-[6.5rem] font-extrabold leading-none tracking-tight text-brand sm:text-[9rem]">
        404
      </p>
      <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
        Cette page est introuvable
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
        La page que vous recherchez a peut-être été déplacée, supprimée, ou
        n&apos;a jamais existé. Vérifiez l&apos;adresse saisie ou repartez de
        l&apos;accueil.
      </p>

      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-brand px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
        >
          <Home className="h-4 w-4" strokeWidth={1.9} />
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/boutique"
          className="inline-flex items-center justify-center gap-2 border border-ink px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-white"
        >
          Voir la boutique
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category quick links */}
      <div className="mt-14 w-full border-t border-line pt-8">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-soft">
          Explorer les rayons
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/boutique?categorie=${c.slug}`}
              className="border border-line px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
