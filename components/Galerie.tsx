"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ease } from "@/lib/motion";

const PHOTOS = [
  { src: "/images/gallery-01.jpg", alt: "Cookies chocolat noisette" },
  { src: "/images/gallery-02.jpg", alt: "Sablés décorés" },
  { src: "/images/gallery-03.jpg", alt: "Meringues colorées" },
  { src: "/images/gallery-04.jpg", alt: "Bredele de Noël" },
  { src: "/images/gallery-06.jpg", alt: "Sablés personnalisés" },
  { src: "/images/gallery-07.jpg", alt: "Cookies double chocolat" },
  { src: "/images/gallery-08.jpg", alt: "Biscuits secs vanille" },
  { src: "/images/gallery-09.jpg", alt: "Commande sur mesure" },
];

function GalleryItem({ src, alt, delay }: { src: string; alt: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease }}
      className="group relative overflow-hidden rounded-2xl bg-beige cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-out"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/15 transition-colors duration-400" />
      </div>
    </motion.div>
  );
}

export default function Galerie() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section id="galerie" className="py-28 md:py-40 bg-beige scroll-mt-20">
      <div className="max-w-5xl mx-auto px-8 md:px-12">
        {/* En-tête centré */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-14 md:mb-16"
        >
          <p className="font-body text-caramel text-xs tracking-[0.25em] uppercase mb-5">
            Galerie
          </p>
          <h2 className="font-heading text-[clamp(2.4rem,5.5vw,3.8rem)] text-brown leading-tight">
            Fait maison,
            <em className="text-terracotta not-italic"> avec soin</em>
          </h2>
          <p className="font-body text-brown-light mt-5 text-sm max-w-sm mx-auto leading-relaxed">
            Chaque commande est préparée à la main, avec amour et précision.
          </p>
        </motion.div>

        {/* Grille */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {PHOTOS.map((photo, i) => (
            <GalleryItem key={photo.src} src={photo.src} alt={photo.alt} delay={i * 0.06} />
          ))}
        </div>

        {/* Bandeau Instagram */}
        <motion.a
          href="https://www.instagram.com/kekiwanono/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.3, ease }}
          className="group mt-5 flex items-center justify-center gap-4 w-full rounded-2xl border border-caramel/25 bg-cream/60 px-8 py-5 hover:bg-cream hover:border-terracotta/40 transition-colors duration-300"
        >
          {/* Logo Instagram SVG dans les couleurs du site */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-6 h-6 shrink-0 text-caramel group-hover:text-terracotta transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
          </svg>
          <span className="font-heading text-xl text-brown group-hover:text-terracotta transition-colors duration-300">
            @kekiwanono
          </span>
          <span className="font-body text-xs text-brown-light tracking-wide uppercase group-hover:text-terracotta/70 transition-colors duration-300 hidden sm:inline">
            — Voir plus sur Instagram
          </span>
        </motion.a>
      </div>
    </section>
  );
}
