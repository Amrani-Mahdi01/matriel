import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export default function HelpCTA() {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
            Un conseil ?
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            Besoin d&apos;aide pour bien choisir ?
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
            Nos conseillers vous accompagnent du samedi au jeudi, de 9h à 19h,
            pour trouver l&apos;appareil qu&apos;il vous faut.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="tel:+213000000000"
            className="inline-flex items-center gap-2.5 bg-white px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            +213 00 00 00 00
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 border border-white/70 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-white hover:text-brand"
          >
            <Mail className="h-4 w-4" strokeWidth={2} />
            Nous écrire
          </Link>
        </div>
      </div>
    </section>
  );
}
