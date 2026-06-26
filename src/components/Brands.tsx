"use client";

import { motion } from "motion/react";

const BRANDS = [
  "Samsung",
  "LG",
  "Condor",
  "Brandt",
  "Beko",
  "Bosch",
  "Toshiba",
  "Iris",
  "Cobra",
  "Géant",
  "Haier",
  "Hisense",
];

export default function Brands() {
  return (
    <section className="border-y border-line bg-cloud">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Nos marques
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Les plus grandes marques, en Algérie
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6"
        >
          {BRANDS.map((b) => (
            <div
              key={b}
              className="flex items-center justify-center bg-cloud py-8 transition-colors duration-300 hover:bg-white"
            >
              <span className="font-display text-xl font-extrabold uppercase tracking-tight text-ink-soft transition-colors duration-300 hover:text-ink">
                {b}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
