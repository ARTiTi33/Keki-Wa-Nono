"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ease } from "@/lib/motion";

export default function Histoire() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="histoire"
      className="py-28 md:py-40 bg-cream-light scroll-mt-20"
    >
      <div
        ref={ref}
        className="max-w-5xl mx-auto px-8 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
      >
        {/* Photo de Noémie */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease }}
          className="flex justify-center lg:justify-start"
        >
          <div className="relative w-72 md:w-80 lg:w-full lg:max-w-sm aspect-[4/5]">
            {/* Cercles décoratifs derrière la photo */}
            <div
              className="absolute -bottom-8 -right-8 w-44 h-44 bg-terracotta/12 rounded-full -z-10"
              aria-hidden="true"
            />
            <div
              className="absolute -top-6 -left-6 w-28 h-28 bg-caramel/20 rounded-full -z-10"
              aria-hidden="true"
            />
            {/* Fond organique visible */}
            <div
              className="absolute inset-0 bg-beige shadow-[0_8px_32px_rgba(61,43,31,0.10)]"
              style={{ borderRadius: "48% 52% 42% 58% / 55% 45% 55% 45%" }}
            />
            <Image
              src="/images/noemie.jpg"
              alt="Noémie, créatrice de Keki Wa Nono, pâtissière à Arès"
              fill
              className="object-cover"
              style={{ borderRadius: "48% 52% 42% 58% / 55% 45% 55% 45%" }}
              sizes="(max-width: 768px) 72vw, (max-width: 1024px) 50vw, 380px"
            />
          </div>
        </motion.div>

        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="flex flex-col gap-6"
        >
          <p className="font-body text-caramel text-xs tracking-[0.25em] uppercase">
            L'histoire
          </p>
          <h2 className="font-heading text-[clamp(2.8rem,6vw,4.4rem)] text-brown leading-[1.05]">
            Les gâteaux
            <br />
            <em className="text-terracotta not-italic">de Nono</em>
          </h2>

          <div className="space-y-5 font-body text-brown-light leading-[1.9] text-[1.0625rem]">
            <p>
              Keki Wa Nono, ça veut dire « les gâteaux de Nono » en swahili.
              Derrière ce nom, une histoire de famille&nbsp;: un père alsacien,
              une mère belge née et grandie en Afrique, et le goût des choses
              simples que l'on partage autour d'une table.
            </p>
            <p>
              À chaque Noël et à chaque anniversaire, il y avait les biscuits
              de ma grand-mère paternelle, les Bredele alsaciens, déclinés en
              mille versions. Depuis quelques années, je reprends ses recettes
              et je les fais vivre à ma façon.
            </p>
            <p>
              C'est ça, Keki Wa Nono&nbsp;: de la gourmandise sans chichi,
              faite maison, pensée pour réconforter.
            </p>
          </div>

          <p className="font-body text-sm text-caramel italic border-t border-beige pt-6 mt-2">
            — Noémie, Arès
          </p>
        </motion.div>
      </div>
    </section>
  );
}
