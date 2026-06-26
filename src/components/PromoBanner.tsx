"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Banknote, ShieldCheck, Truck } from "lucide-react";

const FEATURES = [
  { icon: Truck, label: "Livraison gratuite" },
  { icon: ShieldCheck, label: "Garantie 5 ans" },
  { icon: Banknote, label: "Paiement à la livraison" },
];

export default function PromoBanner() {
  return (
    <section id="promotions" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden border border-line lg:grid-cols-2"
        >
          {/* Left — offer */}
          <div className="flex flex-col justify-center bg-brand px-7 py-12 text-white sm:px-12 sm:py-16">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
              <span className="h-px w-8 bg-white" />
              Offre limitée
            </p>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              Préparez l&apos;été.
              <br />
              Jusqu&apos;à -40% sur la climatisation.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
              Climatiseurs inverter des plus grandes marques, installation
              possible et paiement à la livraison partout en Algérie.
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {FEATURES.map((f) => (
                <li
                  key={f.label}
                  className="flex items-center gap-2 text-sm font-medium text-white"
                >
                  <f.icon className="h-5 w-5" strokeWidth={1.8} />
                  {f.label}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/boutique?categorie=climatisation"
                className="group inline-flex items-center gap-2.5 bg-white px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand transition-colors duration-300 hover:bg-ink hover:text-white"
              >
                J&apos;en profite
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <span className="text-xs uppercase tracking-wide text-white/75">
                Valable jusqu&apos;au 31 août 2026
              </span>
            </div>
          </div>

          {/* Right — image */}
          <div className="relative min-h-[300px] lg:min-h-0">
            <Image
              src="/products/clim.jpg"
              alt="Climatiseur en promotion"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
