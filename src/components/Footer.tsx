import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Catégories",
    links: [
      { label: "Climatisation", href: "/boutique?categorie=climatisation" },
      { label: "Lave-linge", href: "/boutique?categorie=lave-linge" },
      { label: "Réfrigération", href: "/boutique?categorie=refrigeration" },
      { label: "Cuisine", href: "/boutique?categorie=cuisine" },
      { label: "TV & Image", href: "/boutique?categorie=tv-image" },
      {
        label: "Petit électroménager",
        href: "/boutique?categorie=petit-electromenager",
      },
    ],
  },
  {
    title: "Aide & infos",
    links: [
      { label: "Livraison & délais", href: "#" },
      { label: "Paiement à la livraison", href: "#" },
      { label: "Garantie & SAV", href: "#" },
      { label: "Suivi de commande", href: "#" },
      { label: "Questions fréquentes", href: "#" },
    ],
  },
  {
    title: "À propos",
    links: [
      { label: "Qui sommes-nous", href: "/a-propos" },
      { label: "Nos magasins", href: "/contact" },
      { label: "Contact", href: "/contact" },
      { label: "Conditions générales", href: "#" },
      { label: "Confidentialité", href: "#" },
    ],
  },
];

const SOCIALS: { label: string; href: string; path: string }[] = [
  {
    label: "Facebook",
    href: "#",
    path: "M9.1 23.7v-8H6.6v-3.7h2.5V9.5C9.1 5.4 11 3.5 15 3.5c.9 0 1.9.1 2.6.3v3.3h-1.4c-1.3 0-1.7.6-1.7 1.6V12h3.1l-.7 3.7h-2.4v8c5.2-.5 9.4-4.9 9.4-10.2 0-5.6-4.5-10.1-10-10.1S2 7.7 2 13.3c0 5 3.6 9.2 8.4 10.1z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.26 2.2.43.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.17.4.37 1 .43 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.26 1.8-.43 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.17-1 .37-2.2.43-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.26-2.2-.43-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.17-.4-.37-1-.43-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.26-1.8.43-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.17 1-.37 2.2-.43C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.07-.9.04-1.4.2-1.7.32-.4.17-.7.37-1 .67-.3.3-.5.6-.67 1-.12.3-.28.8-.32 1.7C3.5 8.5 3.5 8.9 3.5 12s0 3.5.07 4.7c.04.9.2 1.4.32 1.7.17.4.37.7.67 1 .3.3.6.5 1 .67.3.12.8.28 1.7.32 1.2.06 1.6.07 4.7.07s3.5 0 4.7-.07c.9-.04 1.4-.2 1.7-.32.4-.17.7-.37 1-.67.3-.3.5-.6.67-1 .12-.3.28-.8.32-1.7.06-1.2.07-1.6.07-4.7s0-3.5-.07-4.7c-.04-.9-.2-1.4-.32-1.7-.17-.4-.37-.7-.67-1-.3-.3-.6-.5-1-.67-.3-.12-.8-.28-1.7-.32C15.5 4 15.1 4 12 4zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.1-.4a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z",
  },
  {
    label: "TikTok",
    href: "#",
    path: "M16.5 3c.3 2 1.5 3.5 3.5 3.7v2.7c-1.3 0-2.5-.4-3.5-1.1v5.6a5.2 5.2 0 1 1-5.2-5.2c.3 0 .6 0 .9.07v2.8a2.4 2.4 0 1 0 1.7 2.3V3h2.6z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23.5 6.5a3 3 0 0 0-2.1-2.1C19.5 3.9 12 3.9 12 3.9s-7.5 0-9.4.5A3 3 0 0 0 .5 6.5C0 8.4 0 12 0 12s0 3.6.5 5.5a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.5.5-5.5s0-3.6-.5-5.5zM9.5 15.5v-7L15.8 12l-6.3 3.5z",
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-4 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-brand text-base font-extrabold leading-none text-white">
                É
              </span>
              <span className="font-display text-lg font-extrabold uppercase tracking-tight text-white">
                Électro<span className="text-brand">DZ</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Votre spécialiste de l&apos;électroménager et de la climatisation en
              Algérie. Grandes marques, prix justes, livraison et paiement à la
              livraison dans les 58 wilayas.
            </p>

            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[18px] w-[18px]"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm transition-colors duration-200 hover:text-brand"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} />
                Alger Centre, Alger, Algérie
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} />
                <a href="tel:+213000000000" className="hover:text-brand">
                  +213 00 00 00 00
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} />
                <a href="mailto:contact@electrodz.dz" className="hover:text-brand">
                  contact@electrodz.dz
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={1.8} />
                Sam – Jeu : 9h – 19h
              </li>
            </ul>
          </div>
        </div>

        {/* Payment strip */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs uppercase tracking-[0.12em] text-white/60">
            Modes de paiement
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {["Paiement à la livraison"].map((p) => (
              <span
                key={p}
                className="border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>© 2026 ÉlectroDZ. Tous droits réservés.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white/80">
              Conditions générales
            </a>
            <a href="#" className="hover:text-white/80">
              Confidentialité
            </a>
            <span className="text-white/40">Conçu en Algérie 🇩🇿</span>
          </div>
        </div>

        {/* Credit */}
        <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
          Built by{" "}
          <a
            href="https://dz-ecom.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-white/60 transition-colors hover:text-white"
          >
            dz-ecom
          </a>
        </div>
      </div>
    </footer>
  );
}
