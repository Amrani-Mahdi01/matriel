"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Send } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setDone(true);
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-8 bg-ink px-7 py-12 text-white sm:px-12 sm:py-14 lg:grid-cols-2"
        >
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              <span className="h-px w-8 bg-brand" />
              Newsletter
            </p>
            <h2 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Recevez nos offres en avant-première
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
              Promotions, nouveautés et bons plans électroménager — directement
              dans votre boîte mail.
            </p>
          </div>

          <div className="lg:justify-self-end lg:w-full lg:max-w-md">
            {done ? (
              <div className="flex items-center gap-3 border border-white/20 bg-white/5 px-5 py-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-brand text-white">
                  <Check className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <p className="text-sm text-white/90">
                  Merci ! Vous êtes inscrit. À bientôt pour nos meilleures offres.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse e-mail"
                  className="h-13 w-full border border-white/20 bg-white px-4 text-sm text-ink outline-none placeholder:text-ink-soft focus:border-brand sm:flex-1"
                />
                <button
                  type="submit"
                  className="group inline-flex h-13 shrink-0 items-center justify-center gap-2 bg-brand px-7 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-brand-dark"
                >
                  S&apos;inscrire
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            )}
            <p className="mt-3 text-xs text-white/50">
              Pas de spam. Désinscription en un clic.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
