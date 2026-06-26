import { Suspense } from "react";
import type { Metadata } from "next";
import BoutiqueClient from "@/components/BoutiqueClient";

export const metadata: Metadata = {
  title: "Boutique — ÉlectroDZ",
  description:
    "Tout l'électroménager et la climatisation en Algérie. Filtrez par catégorie, prix et trouvez le meilleur prix.",
};

export default function BoutiquePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-24 text-center text-sm text-ink-soft sm:px-6">
          Chargement de la boutique…
        </div>
      }
    >
      <BoutiqueClient />
    </Suspense>
  );
}
