"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Headset,
  ShieldCheck,
  Truck,
} from "lucide-react";

const SLIDE_DURATION = 6000;

type Slide = {
  img: string;
  alt: string;
  eyebrow: string;
  pre: string;
  accent: string;
  post: string;
  text: string;
  cta: string;
  href: string;
};

const SLIDES: Slide[] = [
  {
    img: "/products/hero.jpg",
    alt: "Cuisine équipée et électroménager moderne",
    eyebrow: "Soldes d'été · jusqu'à -40%",
    pre: "Tout l'électroménager,",
    accent: " au juste prix",
    post: ".",
    text: "Climatiseurs, lave-linge, réfrigérateurs et plus — livrés partout en Algérie, avec paiement à la livraison.",
    cta: "Découvrir les offres",
    href: "/boutique?tri=remise",
  },
  {
    img: "/products/lave.jpg",
    alt: "Lave-linge dans une buanderie moderne",
    eyebrow: "Lavage & entretien",
    pre: "Des lave-linge",
    accent: " fiables",
    post: ", garantie 5 ans.",
    text: "Grandes marques, capacités de 6 à 12 kg et technologie inverter pour économiser l'énergie.",
    cta: "Voir les lave-linge",
    href: "/boutique?categorie=lave-linge",
  },
  {
    img: "/products/cuisine.jpg",
    alt: "Cuisine moderne entièrement équipée",
    eyebrow: "Cuisine & cuisson",
    pre: "Équipez votre",
    accent: " cuisine",
    post: " de A à Z.",
    text: "Fours, plaques, hottes et petit électroménager des plus grandes marques au meilleur prix.",
    cta: "Explorer la cuisine",
    href: "/boutique?categorie=cuisine",
  },
  {
    img: "/products/tv.jpg",
    alt: "Téléviseur Smart TV grand écran",
    eyebrow: "TV & Image",
    pre: "Le grand écran,",
    accent: " à petit prix",
    post: ".",
    text: "Smart TV 4K du 32 au 75 pouces, livraison et installation incluses dans votre wilaya.",
    cta: "Voir les téléviseurs",
    href: "/boutique?categorie=tv-image",
  },
];

const CATEGORIES = [
  {
    label: "Climatiseurs",
    img: "/products/clim.jpg",
    meta: "120+ modèles",
    href: "/boutique?categorie=climatisation",
  },
  {
    label: "Lave-linge",
    img: "/products/lave.jpg",
    meta: "80+ modèles",
    href: "/boutique?categorie=lave-linge",
  },
  {
    label: "Cuisine & Four",
    img: "/products/cuisine.jpg",
    meta: "200+ produits",
    href: "/boutique?categorie=cuisine",
  },
  {
    label: "TV & Image",
    img: "/products/tv.jpg",
    meta: "60+ modèles",
    href: "/boutique?categorie=tv-image",
  },
];

const TRUST = [
  { icon: Truck, title: "Livraison 58 wilayas", sub: "Rapide et suivie" },
  { icon: Banknote, title: "Paiement à la livraison", sub: "Payez à la réception" },
  { icon: ShieldCheck, title: "Garantie officielle", sub: "Jusqu'à 5 ans" },
  { icon: Headset, title: "Service après-vente", sub: "Assistance dédiée" },
];

const textGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const textItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const gridGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const gridItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const [index, setIndex] = useState(0);
  const count = SLIDES.length;

  const goTo = useCallback((i: number) => setIndex((i + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  // Auto-advance; resets whenever the active slide changes (incl. manual nav).
  useEffect(() => {
    const id = setTimeout(next, SLIDE_DURATION);
    return () => clearTimeout(id);
  }, [index, next]);

  const slide = SLIDES[index];

  return (
    <section className="bg-white">
      {/* ---- Full-bleed slider ---- */}
      <div className="relative h-[78vh] max-h-[820px] min-h-[500px] w-full overflow-hidden bg-ink">
        {/* Slides */}
        {SLIDES.map((s, i) => (
          <div
            key={s.img}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={s.img}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover transition-transform ease-out ${
                i === index ? "scale-110" : "scale-100"
              }`}
              style={{ transitionDuration: "7000ms" }}
            />
          </div>
        ))}

        {/* Scrims for legibility */}
        <div className="absolute inset-0 bg-linear-to-r from-ink/85 via-ink/45 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-ink/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-20 sm:px-6 sm:pb-16">
          <motion.div
            key={index}
            variants={textGroup}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            <motion.div
              variants={textItem}
              className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white"
            >
              <span className="h-px w-8 bg-brand" />
              {slide.eyebrow}
            </motion.div>

            <motion.h1
              variants={textItem}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {slide.pre}
              <span className="text-brand">{slide.accent}</span>
              {slide.post}
            </motion.h1>

            <motion.p
              variants={textItem}
              className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg"
            >
              {slide.text}
            </motion.p>

            <motion.div variants={textItem} className="mt-9 flex flex-wrap gap-3">
              <Link
                href={slide.href}
                className="group inline-flex items-center gap-2.5 bg-brand px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-brand-dark"
              >
                {slide.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/boutique"
                className="inline-flex items-center gap-2 border border-white/70 px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-white hover:text-ink"
              >
                Tout le catalogue
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Side arrows */}
        <button
          aria-label="Diapositive précédente"
          onClick={prev}
          className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/40 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-ink md:flex"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.8} />
        </button>
        <button
          aria-label="Diapositive suivante"
          onClick={next}
          className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/40 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-ink md:flex"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={1.8} />
        </button>

        {/* Bottom controls */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pb-7 sm:px-6">
            {/* Counter + dots */}
            <div className="flex items-center gap-5">
              <span className="font-display text-sm font-semibold tabular-nums text-white">
                <span className="text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mx-1 text-white/50">/</span>
                {String(count).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.img}
                    aria-label={`Aller à la diapositive ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={`h-1.5 transition-all duration-300 ${
                      i === index
                        ? "w-8 bg-brand"
                        : "w-4 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Mobile arrows */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                aria-label="Précédent"
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center border border-white/40 text-white"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
              </button>
              <button
                aria-label="Suivant"
                onClick={next}
                className="flex h-10 w-10 items-center justify-center border border-white/40 text-white"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Auto-play progress bar */}
          <div className="h-1 w-full bg-white/15">
            <motion.div
              key={index}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
              className="h-full bg-brand"
            />
          </div>
        </div>
      </div>

      {/* ---- Stats strip ---- */}
      <div className="border-b border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-line px-4 sm:px-6">
          {[
            { n: "50k+", l: "Clients équipés" },
            { n: "4,9/5", l: "Note clients" },
            { n: "58", l: "Wilayas livrées" },
          ].map((s) => (
            <div key={s.l} className="px-2 py-6 text-center sm:py-7">
              <p className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                {s.n}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-wide text-ink-soft sm:text-xs">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---- Categories ---- */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Rayons
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Nos catégories phares
            </h2>
          </div>
          <Link
            href="/boutique"
            className="group hidden items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:text-brand sm:inline-flex"
          >
            Tout voir
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <motion.div
          variants={gridGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {CATEGORIES.map((cat) => (
            <motion.div key={cat.label} variants={gridItem}>
              <Link
                href={cat.href}
                className="group relative block overflow-hidden border border-line"
              >
              <div className="relative aspect-4/5 w-full overflow-hidden bg-cloud">
                <Image
                  src={cat.img}
                  alt={cat.label}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/70">
                  {cat.meta}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-white">
                    {cat.label}
                  </h3>
                  <ArrowRight className="h-4 w-4 -translate-x-1 text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
                <span className="mt-2 block h-0.5 w-0 bg-brand transition-all duration-300 group-hover:w-10" />
              </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ---- Trust bar ---- */}
      <div className="border-t border-line bg-cloud">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-line px-4 sm:px-6 lg:grid-cols-4">
          {TRUST.map((t) => (
            <div
              key={t.title}
              className="flex items-center gap-3 px-4 py-6 sm:px-6 lg:justify-center"
            >
              <t.icon className="h-6 w-6 shrink-0 text-brand" strokeWidth={1.6} />
              <div>
                <p className="text-sm font-semibold text-ink">{t.title}</p>
                <p className="text-xs text-ink-soft">{t.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
