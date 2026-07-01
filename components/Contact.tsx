"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ease } from "@/lib/motion";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", occasion: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
          subject: `Nouvelle commande Keki Wa Nono${form.occasion ? " — " + form.occasion : ""}`,
          from_name: form.name,
          email: form.email,
          message: form.message,
          occasion: form.occasion,
          replyto: form.email,
        }),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setForm({ name: "", email: "", occasion: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-2xl bg-cream-light border border-beige font-body text-brown placeholder:text-brown-light/40 text-sm focus:outline-none focus:border-terracotta/60 focus:ring-1 focus:ring-terracotta/30 transition-all duration-200";

  return (
    <section id="contact" className="py-28 md:py-40 bg-cream scroll-mt-20">
      <div
        ref={ref}
        className="max-w-5xl mx-auto px-8 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20"
      >
        {/* Texte et coordonnées */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease }}
          className="flex flex-col gap-6"
        >
          <p className="font-body text-caramel text-xs tracking-[0.25em] uppercase">Contact</p>
          <h2 className="font-heading text-[clamp(2.4rem,5.5vw,3.8rem)] text-brown leading-tight">
            Envie de
            <br />
            <em className="text-terracotta not-italic">commander&nbsp;?</em>
          </h2>
          <p className="font-body text-brown-light leading-relaxed text-[1.0625rem] max-w-xs">
            Écrivez-moi pour me parler de votre projet — je prépare chaque
            commande sur mesure et je vous réponds très vite.
          </p>

          <ul className="flex flex-col gap-5 mt-2" role="list">
            <li>
              <ContactLink href="tel:+33613196888">
                <IconSlot><PhoneIcon /></IconSlot>
                <div>
                  <Label>Téléphone</Label>
                  <Value>06 13 19 68 88</Value>
                </div>
              </ContactLink>
            </li>
            <li>
              <ContactLink href="mailto:kekiwanono@gmail.com">
                <IconSlot><MailIcon /></IconSlot>
                <div>
                  <Label>E-mail</Label>
                  <Value>kekiwanono@gmail.com</Value>
                </div>
              </ContactLink>
            </li>
            <li>
              <ContactLink href="https://www.instagram.com/kekiwanono/" external>
                <IconSlot><InstagramIcon /></IconSlot>
                <div>
                  <Label>Instagram</Label>
                  <Value>@kekiwanono</Value>
                </div>
              </ContactLink>
            </li>
          </ul>
        </motion.div>

        {/* Formulaire */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.15, ease }}
        >
          {status === "success" ? (
            <div className="bg-cream-light rounded-3xl p-10 text-center shadow-[0_4px_24px_rgba(61,43,31,0.08)] flex flex-col items-center gap-4 min-h-[400px] justify-center">
              <span className="font-heading text-terracotta text-5xl">Merci&nbsp;!</span>
              <p className="font-body text-brown-light leading-relaxed max-w-xs">
                Votre message a bien été envoyé. Je vous réponds très
                prochainement.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-cream-light rounded-3xl p-8 md:p-10 shadow-[0_4px_24px_rgba(61,43,31,0.08)] flex flex-col gap-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-body text-xs text-caramel uppercase tracking-wide">
                    Votre nom
                  </label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Marie Dupont" className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-body text-xs text-caramel uppercase tracking-wide">
                    Votre e-mail
                  </label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="marie@exemple.fr" className={inputClass} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="occasion" className="font-body text-xs text-caramel uppercase tracking-wide">
                  Occasion <span className="normal-case text-brown-light/50">(facultatif)</span>
                </label>
                <select id="occasion" name="occasion" value={form.occasion} onChange={handleChange} className={inputClass}>
                  <option value="">Choisir une occasion</option>
                  <option value="Commande personnelle">Commande personnelle</option>
                  <option value="Anniversaire">Anniversaire</option>
                  <option value="Mariage">Mariage</option>
                  <option value="Fêtes de fin d'année">Fêtes de fin d'année</option>
                  <option value="Entreprise / événement">Entreprise / événement</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-body text-xs text-caramel uppercase tracking-wide">
                  Votre message
                </label>
                <textarea
                  id="message" name="message" required rows={5} value={form.message} onChange={handleChange}
                  placeholder="Parlez-moi de votre commande : quantités, saveurs, délai souhaité…"
                  className={`${inputClass} resize-none`}
                />
              </div>

              {status === "error" && (
                <p className="font-body text-sm text-red-700">
                  Une erreur est survenue. Réessayez ou contactez-nous directement par e-mail.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3.5 bg-terracotta text-cream-light font-body text-sm rounded-full hover:bg-terracotta-light disabled:opacity-60 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2"
              >
                {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
              </button>

              <p className="font-body text-xs text-brown-light/45 text-center leading-relaxed">
                Vos informations sont uniquement utilisées pour répondre à votre commande.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function ContactLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex items-center gap-4 group hover:text-terracotta transition-colors duration-200"
    >
      {children}
    </a>
  );
}

function IconSlot({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex-shrink-0 w-11 h-11 rounded-full bg-beige flex items-center justify-center group-hover:bg-terracotta/10 transition-colors duration-200">
      {children}
    </span>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-body text-xs text-caramel uppercase tracking-wide mb-0.5">{children}</p>;
}

function Value({ children }: { children: React.ReactNode }) {
  return <p className="font-body text-brown text-sm">{children}</p>;
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brown-light">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.81 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.09a16 16 0 006.89 6.89l1.42-1.42a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brown-light">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brown-light">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
