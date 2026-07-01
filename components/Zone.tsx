"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ease } from "@/lib/motion";

export default function Zone() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 md:py-40 bg-cream-light">
      <div
        ref={ref}
        className="max-w-5xl mx-auto px-8 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center"
      >
        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease }}
          className="flex flex-col gap-6"
        >
          <p className="font-body text-caramel text-xs tracking-[0.25em] uppercase">
            Où me trouver
          </p>
          <h2 className="font-heading text-[clamp(2.4rem,5.5vw,3.8rem)] text-brown leading-tight">
            Arès,
            <br />
            <em className="text-terracotta not-italic">Bassin d'Arcachon</em>
          </h2>

          <div className="space-y-4 font-body text-brown-light leading-relaxed">
            <p>
              Je prépare toutes mes douceurs depuis chez moi, à Arès, sur le
              Bassin d'Arcachon. Chaque commande est faite à la main, dans ma
              cuisine, avec les recettes que j'aime.
            </p>
            <p>
              Je vous donne rendez-vous pour que vous puissiez venir récupérer
              votre commande. Je préciserai prochainement si je peux livrer
              autour d'Arès.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-4 py-2 bg-beige text-brown-light font-body text-sm rounded-full">
              Arès (33740)
            </span>
            <span className="px-4 py-2 bg-beige text-brown-light font-body text-sm rounded-full">
              Bassin d'Arcachon
            </span>
            <span className="px-4 py-2 bg-terracotta/10 text-terracotta font-body text-sm rounded-full border border-terracotta/20">
              Sur rendez-vous
            </span>
          </div>
        </motion.div>

        {/* Carte */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.15, ease }}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(61,43,31,0.14)] aspect-[4/3]">
            <iframe
              title="Carte centrée sur Arès, Bassin d'Arcachon"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-1.2293%2C44.7227%2C-1.0573%2C44.8107&layer=mapnik&marker=44.766,-1.143"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              aria-label="Carte indiquant la commune d'Arès sur le Bassin d'Arcachon"
            />
          </div>
          <div className="mt-3 px-1 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-terracotta flex-shrink-0" />
            <p className="font-body text-xs text-brown-light">
              Arès — adresse exacte communiquée sur commande
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
