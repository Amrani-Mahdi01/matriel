import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Award, Banknote, Headset, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos — ÉlectroDZ",
  description:
    "ÉlectroDZ, votre spécialiste de l'électroménager et de la climatisation en Algérie.",
};

const VALUES = [
  {
    icon: Banknote,
    title: "Le juste prix",
    text: "Nous négocions directement avec les marques pour vous offrir les meilleurs prix du marché algérien.",
  },
  {
    icon: Truck,
    title: "Livraison nationale",
    text: "Une logistique fiable qui dessert les 58 wilayas, avec paiement à la livraison partout.",
  },
  {
    icon: Award,
    title: "Produits garantis",
    text: "Uniquement des produits neufs et d'origine, avec garantie officielle constructeur.",
  },
  {
    icon: Headset,
    title: "Service après-vente",
    text: "Une équipe dédiée pour vous conseiller avant l'achat et vous accompagner après.",
  },
];

const STATS = [
  { n: "50 000+", l: "Clients équipés" },
  { n: "58", l: "Wilayas livrées" },
  { n: "5 000+", l: "Produits en stock" },
  { n: "4,9/5", l: "Note moyenne" },
];

export default function AProposPage() {
  return (
    <main>
      {/* Intro */}
      <section className="border-b border-line bg-cloud">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Qui sommes-nous
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            L&apos;électroménager pensé pour les foyers algériens
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">
            ÉlectroDZ est né d&apos;une idée simple : rendre l&apos;électroménager
            de qualité accessible à tous, partout en Algérie. Climatiseurs,
            lave-linge, réfrigérateurs, matériel de cuisine — nous sélectionnons
            les meilleures marques et les livrons chez vous, avec un paiement à la
            livraison en toute confiance.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center bg-brand-50 text-brand">
                <v.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-ink">
                {v.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-ink text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-4 sm:px-6 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="px-2 py-10 text-center">
              <p className="font-display text-3xl font-extrabold sm:text-4xl">
                {s.n}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/60">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Prêt à équiper votre maison ?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft">
          Découvrez notre catalogue complet et profitez de nos meilleures offres.
        </p>
        <Link
          href="/boutique"
          className="group mt-7 inline-flex items-center gap-2.5 bg-brand px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
        >
          Voir la boutique
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </section>
    </main>
  );
}
