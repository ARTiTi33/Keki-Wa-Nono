"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ease } from "@/lib/motion";

const AVIS = [
  {
    id: 1,
    nom: "— À compléter",
    texte:
      "Emplacement réservé pour un avis client. Noémie recueille les retours de ses anciennes commandes.",
    occasion: "Commande particulière",
    placeholder: true,
  },
  {
    id: 2,
    nom: "— À compléter",
    texte:
      "Emplacement réservé pour un avis client. Noémie recueille les retours de ses anciennes commandes.",
    occasion: "Mariage",
    placeholder: true,
  },
  {
    id: 3,
    nom: "— À compléter",
    texte:
      "Emplacement réservé pour un avis client. Noémie recueille les retours de ses anciennes commandes.",
    occasion: "Fêtes de fin d'année",
    placeholder: true,
  },
];

function AvisCard({
  nom,
  texte,
  occasion,
  placeholder,
  delay,
}: {
  nom: string;
  texte: string;
  occasion: string;
  placeholder: boolean;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease }}
      className={`relative bg-cream-light rounded-3xl p-8 flex flex-col gap-5 shadow-[0_4px_24px_rgba(61,43,31,0.07)] ${
        placeholder ? "opacity-55" : ""
      }`}
    >
      <span
        className="absolute top-6 right-8 font-heading text-[5rem] leading-none text-terracotta/12 select-none"
        aria-hidden="true"
      >
        «
      </span>

      <span className="inline-block self-start px-3 py-1 bg-beige text-caramel text-[11px] font-body tracking-wide rounded-full">
        {occasion}
      </span>

      <p
        className={`font-body text-brown-light leading-[1.85] text-[0.9375rem] flex-1 ${
          placeholder ? "italic" : ""
        }`}
      >
        {texte}
      </p>

      <p className="font-heading text-xl text-brown">{nom}</p>
    </motion.div>
  );
}

export default function Avis() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section className="py-28 md:py-40 bg-cream">
      <div className="max-w-5xl mx-auto px-8 md:px-12">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-14"
        >
          <p className="font-body text-caramel text-xs tracking-[0.25em] uppercase mb-5">
            Ils ont commandé
          </p>
          <h2 className="font-heading text-[clamp(2.4rem,5.5vw,3.8rem)] text-brown leading-tight">
            Ce qu'ils en disent
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AVIS.map((a, i) => (
            <AvisCard key={a.id} {...a} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
