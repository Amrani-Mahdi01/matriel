"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";

const INFO = [
  { icon: MapPin, label: "Adresse", value: "Alger Centre, Alger, Algérie" },
  { icon: Phone, label: "Téléphone", value: "+213 00 00 00 00" },
  { icon: Mail, label: "E-mail", value: "contact@electrodz.dz" },
  { icon: Clock, label: "Horaires", value: "Samedi – Jeudi : 9h – 19h" },
];

const inputCls =
  "w-full border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main>
      <div className="border-b border-line bg-cloud">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Contact
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Une question ? Écrivez-nous
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            Notre équipe vous répond rapidement pour toute question sur nos
            produits, votre commande, la livraison ou le service après-vente.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_360px]">
        {/* Form */}
        <div className="border border-line p-6 sm:p-8">
          {sent ? (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-brand" strokeWidth={1.4} />
              <h2 className="font-display text-xl font-extrabold text-ink">
                Message envoyé !
              </h2>
              <p className="max-w-sm text-sm text-ink-soft">
                Merci de nous avoir contactés. Nous reviendrons vers vous dans les
                plus brefs délais.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">
                    Nom complet
                  </label>
                  <input required className={inputCls} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">
                    Téléphone
                  </label>
                  <input type="tel" required className={inputCls} />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">
                  E-mail
                </label>
                <input type="email" required className={inputCls} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">
                  Message
                </label>
                <textarea rows={5} required className={inputCls} />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 bg-brand px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-dark"
              >
                Envoyer le message
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <aside className="space-y-px border border-line bg-line">
          {INFO.map((i) => (
            <div key={i.label} className="flex items-start gap-4 bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-50 text-brand">
                <i.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.1em] text-ink-soft">
                  {i.label}
                </p>
                <p className="mt-1 text-sm font-medium text-ink">{i.value}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </main>
  );
}
