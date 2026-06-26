"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { useSearch } from "@/components/SearchProvider";

const NAV_LINKS = [
  { label: "Climatisation", href: "/boutique?categorie=climatisation" },
  { label: "Lave-linge", href: "/boutique?categorie=lave-linge" },
  { label: "Réfrigération", href: "/boutique?categorie=refrigeration" },
  { label: "Cuisine", href: "/boutique?categorie=cuisine" },
  { label: "TV & Image", href: "/boutique?categorie=tv-image" },
  { label: "Promotions", href: "/boutique?tri=remise", accent: true },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, open: openCart } = useCart();
  const { open: openSearch } = useSearch();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-brand text-white">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center px-4 text-[10px] font-medium uppercase tracking-[0.1em] sm:justify-between sm:text-[11px] sm:tracking-[0.14em]">
          <p className="truncate">
            <span className="sm:hidden">Paiement à la livraison · 58 wilayas</span>
            <span className="hidden sm:inline">
              Livraison dans les 58 wilayas — Paiement à la livraison
            </span>
          </p>
          <a
            href="tel:+213000000000"
            className="hidden shrink-0 transition-opacity hover:opacity-70 sm:block"
          >
            Commande &amp; conseil : +213 00 00 00 00
          </a>
        </div>
      </div>

      {/* Main bar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`border-b border-line transition-colors duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md" : "bg-white"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center bg-brand text-base font-extrabold leading-none text-white">
              É
            </span>
            <span className="font-display text-lg font-extrabold uppercase tracking-tight">
              Électro<span className="text-brand">DZ</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`group relative py-1 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
                    link.accent ? "text-brand" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-brand transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              aria-label="Rechercher"
              onClick={openSearch}
              className="flex h-10 w-10 items-center justify-center text-ink-soft transition-colors hover:text-ink"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </button>

            <button
              onClick={openCart}
              aria-label="Ouvrir le panier"
              className="relative flex h-10 items-center gap-2 bg-ink px-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-brand"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.8} />
              <span className="hidden sm:inline">Panier</span>
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center bg-brand px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {count}
                </span>
              )}
            </button>

            <button
              aria-label="Menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-brand lg:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.8} />
            </button>
          </div>
        </nav>
      </motion.div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-ink/50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-[84%] max-w-sm flex-col bg-white lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-5">
                <span className="font-display text-lg font-extrabold uppercase tracking-tight">
                  Électro<span className="text-brand">DZ</span>
                </span>
                <button
                  aria-label="Fermer"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-brand"
                >
                  <X className="h-6 w-6" strokeWidth={1.8} />
                </button>
              </div>

              <nav className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block border-b border-line px-5 py-4 text-sm font-medium uppercase tracking-[0.08em] transition-colors hover:bg-cloud ${
                        link.accent ? "text-brand" : "text-ink"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <Link
                  href="/boutique"
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-line px-5 py-4 text-sm font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:bg-cloud"
                >
                  Toute la boutique
                </Link>
              </nav>

              <a
                href="tel:+213000000000"
                className="mt-auto bg-brand py-4 text-center text-sm font-semibold uppercase tracking-[0.08em] text-white"
              >
                Commander par téléphone
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
