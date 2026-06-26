"use client";

import { useState } from "react";
import Link from "next/link";
import { Banknote, CheckCircle2, ShoppingBag } from "lucide-react";
import { formatDA } from "@/lib/products";
import { useCart, type CartItem } from "@/components/CartProvider";

type DeliveryId = "domicile" | "stopdesk";

const DELIVERY_OPTIONS: {
  id: DeliveryId;
  label: string;
  desc: string;
  price: number;
}[] = [
  {
    id: "domicile",
    label: "Livraison à domicile",
    desc: "Le livreur vous appelle et livre directement à votre adresse.",
    price: 700,
  },
  {
    id: "stopdesk",
    label: "Stop desk — point de retrait",
    desc: "Retirez votre colis au bureau de livraison le plus proche.",
    price: 400,
  },
];

const WILAYAS = [
  "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra",
  "Béchar", "Blida", "Bouira", "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret",
  "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Sétif", "Saïda", "Skikda",
  "Sidi Bel Abbès", "Annaba", "Guelma", "Constantine", "Médéa", "Mostaganem",
  "M'Sila", "Mascara", "Ouargla", "Oran", "El Bayadh", "Illizi",
  "Bordj Bou Arréridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt",
  "El Oued", "Khenchela", "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma",
  "Aïn Témouchent", "Ghardaïa", "Relizane", "Timimoun", "Bordj Badji Mokhtar",
  "Ouled Djellal", "Béni Abbès", "In Salah", "In Guezzam", "Touggourt",
  "Djanet", "El M'Ghair", "El Meniaa",
];

export default function CommandePage() {
  const { items, subtotal, clear } = useCart();
  const [done, setDone] = useState<{ ref: string; total: number } | null>(null);
  const [delivery, setDelivery] = useState<DeliveryId>("domicile");

  const selectedDelivery =
    DELIVERY_OPTIONS.find((o) => o.id === delivery) ?? DELIVERY_OPTIONS[0];
  const shipping = items.length === 0 ? 0 : selectedDelivery.price;
  const total = subtotal + shipping;

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    const ref =
      "EDZ-" + Math.floor(100000 + Math.random() * 900000).toString();
    const orderTotal = total;
    clear();
    setDone({ ref, total: orderTotal });
    window.scrollTo({ top: 0 });
  }

  // Confirmation
  if (done) {
    return (
      <main className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-24 text-center sm:px-6">
        <CheckCircle2 className="h-14 w-14 text-brand" strokeWidth={1.4} />
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">
          Commande confirmée !
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-ink-soft">
          Merci pour votre confiance. Votre commande{" "}
          <span className="font-semibold text-ink">{done.ref}</span> d&apos;un
          montant de{" "}
          <span className="font-semibold text-brand">{formatDA(done.total)}</span>{" "}
          a bien été enregistrée. Un conseiller vous appellera pour confirmer la
          livraison et le paiement à la réception.
        </p>
        <Link
          href="/boutique"
          className="mt-2 inline-flex bg-brand px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
        >
          Continuer mes achats
        </Link>
      </main>
    );
  }

  // Empty
  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-24 text-center sm:px-6">
        <ShoppingBag className="h-12 w-12 text-line" strokeWidth={1.3} />
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink">
          Aucun article à commander
        </h1>
        <Link
          href="/boutique"
          className="mt-2 inline-flex bg-brand px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
        >
          Aller à la boutique
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Finaliser la commande
      </h1>

      <form
        onSubmit={placeOrder}
        className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]"
      >
        {/* Form */}
        <div className="space-y-8">
          <Section title="Vos coordonnées">
            <Field label="Nom complet" htmlFor="name">
              <input id="name" name="name" required className={inputCls} />
            </Field>
            <Field label="Téléphone" htmlFor="phone">
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="06 00 00 00 00"
                className={inputCls}
              />
            </Field>
          </Section>

          <Section title="Adresse de livraison">
            <Field label="Wilaya" htmlFor="wilaya">
              <select id="wilaya" name="wilaya" required className={inputCls} defaultValue="">
                <option value="" disabled>
                  Choisir une wilaya
                </option>
                {WILAYAS.map((w, i) => (
                  <option key={w} value={w}>
                    {String(i + 1).padStart(2, "0")} — {w}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Commune & adresse" htmlFor="address">
              <textarea
                id="address"
                name="address"
                required
                rows={3}
                className={inputCls}
              />
            </Field>
            <Field label="Note (facultatif)" htmlFor="note">
              <textarea id="note" name="note" rows={2} className={inputCls} />
            </Field>
          </Section>

          <Section title="Mode de livraison">
            {DELIVERY_OPTIONS.map((o) => {
              const active = o.id === delivery;
              return (
                <label
                  key={o.id}
                  className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                    active ? "border-brand bg-brand-50" : "border-line"
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value={o.id}
                    checked={active}
                    onChange={() => setDelivery(o.id)}
                    className="mt-1 accent-[var(--color-brand)]"
                  />
                  <span className="flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-semibold text-ink">
                        {o.label}
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-brand">
                        {formatDA(o.price)}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-soft">
                      {o.desc}
                    </span>
                  </span>
                </label>
              );
            })}
          </Section>

          <Section title="Mode de paiement">
            <div className="flex items-start gap-3 border border-brand bg-brand-50 p-4">
              <Banknote
                className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                strokeWidth={1.7}
              />
              <span>
                <span className="block text-sm font-semibold text-ink">
                  Paiement à la livraison
                </span>
                <span className="block text-xs text-ink-soft">
                  Payez en espèces à la réception de votre commande — c&apos;est
                  notre seul mode de paiement.
                </span>
              </span>
            </div>
          </Section>
        </div>

        {/* Summary */}
        <aside className="h-fit border border-line p-5 lg:sticky lg:top-28">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.1em] text-ink">
            Votre commande
          </h2>
          <ul className="mt-4 space-y-3 border-b border-line pb-4">
            {items.map((item: CartItem) => (
              <li key={item.product.slug} className="flex justify-between gap-3 text-sm">
                <span className="text-ink-soft">
                  {item.qty} × {item.product.name}
                </span>
                <span className="shrink-0 font-medium text-ink">
                  {formatDA(item.product.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 border-b border-line py-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Sous-total</dt>
              <dd className="font-medium text-ink">{formatDA(subtotal)}</dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-ink-soft">
                Livraison
                <span className="mt-0.5 block text-xs text-ink-soft/70">
                  {selectedDelivery.label}
                </span>
              </dt>
              <dd className="shrink-0 font-medium text-ink">
                {formatDA(shipping)}
              </dd>
            </div>
          </dl>
          <div className="flex items-baseline justify-between py-4">
            <span className="text-sm font-semibold text-ink">Total</span>
            <span className="font-display text-2xl font-extrabold text-brand">
              {formatDA(total)}
            </span>
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center bg-brand py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
          >
            Confirmer la commande
          </button>
        </aside>
      </form>
    </main>
  );
}

const inputCls =
  "w-full border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-line p-5 sm:p-6">
      <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.1em] text-ink">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-ink-soft"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
