"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/motion";

const FILIGREE = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 3 L37 20 L20 37 L3 20 Z' fill='none' stroke='%233D2B1F' stroke-width='0.8'/%3E%3Cpath d='M20 11 L29 20 L20 29 L11 20 Z' fill='none' stroke='%233D2B1F' stroke-width='0.4'/%3E%3C/svg%3E")`;

const COLLAGE: { src: string; alt: string; dia: number; top: number; left: number; delay: number }[] = [
  { src: "/images/produit-cookies.jpg",     alt: "Cookies",          dia: 180, top:  10, left:   5, delay: 0.00 },
  { src: "/images/gallery-07.jpg",          alt: "Réalisation",      dia: 155, top:   0, left: 185, delay: 0.07 },
  { src: "/images/produit-biscuits.jpg",    alt: "Biscuits",         dia: 100, top: 180, left:   0, delay: 0.14 },
  { src: "/images/produit-sables.jpg",      alt: "Sablés",           dia: 128, top: 162, left: 108, delay: 0.21 },
  { src: "/images/produit-meringues.jpg",   alt: "Meringues",        dia: 100, top: 145, left: 248, delay: 0.28 },
  { src: "/images/gallery-01.jpg",          alt: "Réalisation",      dia: 108, top: 287, left:  18, delay: 0.35 },
  { src: "/images/produit-sables-noel.jpg", alt: "Sablés de Noël",   dia:  96, top: 248, left: 221, delay: 0.42 },
  { src: "/images/gallery-06.jpg",          alt: "Réalisation",      dia:  86, top: 248, left: 320, delay: 0.49 },
  { src: "/images/gallery-03.jpg",          alt: "Réalisation",      dia:  92, top: 400, left:  10, delay: 0.56 },
  { src: "/images/gallery-02.jpg",          alt: "Réalisation",      dia: 112, top: 388, left: 104, delay: 0.63 },
  { src: "/images/produit-cookie-cake.png", alt: "Cookie cake",      dia:  88, top: 382, left: 232, delay: 0.70 },
  { src: "/images/produit-number-cake.png", alt: "Number cake",      dia:  76, top: 395, left: 332, delay: 0.77 },
  { src: "/images/gallery-08.jpg",          alt: "Réalisation",      dia:  68, top: 488, left:  68, delay: 0.84 },
];

const MOBILE_CIRCLES = [
  { src: "/images/produit-cookies.jpg",     alt: "Cookies",      dia: 86  },
  { src: "/images/gallery-07.jpg",          alt: "Réalisation",  dia: 106 },
  { src: "/images/produit-cookie-cake.png", alt: "Cookie cake",  dia: 86  },
  { src: "/images/produit-number-cake.png", alt: "Number cake",  dia: 72  },
];

export default function Hero() {
  return (
    <section className="relative min-h-svh overflow-x-hidden bg-cream">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{ backgroundImage: FILIGREE, backgroundSize: "40px 40px" }}
        aria-hidden="true"
      />

      <h1 className="sr-only">Keki Wa Nono — Pâtisserie artisanale à Arès</h1>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 pt-24 md:pt-28 pb-20">
        <div className="flex flex-col md:flex-row md:items-center md:gap-10 min-h-[calc(100svh-7rem)]">

          {/* Colonne gauche : logo + texte */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex-1 text-center md:text-left"
          >
            <motion.div variants={fadeUp} className="mb-5 flex justify-center md:justify-start">
              <Image
                src="/images/logo.png"
                alt="Keki Wa Nono"
                width={591}
                height={295}
                priority
                className="w-[160px] md:w-full md:max-w-[300px] lg:max-w-[380px] h-auto"
              />
            </motion.div>

            <motion.p variants={fadeUp} className="font-body text-caramel text-xs tracking-[0.25em] uppercase mb-5">
              Pâtisserie artisanale · Arès · Bassin d'Arcachon
            </motion.p>

            <motion.p variants={fadeUp} className="font-body text-base md:text-lg text-brown-light leading-relaxed mb-8 max-w-sm mx-auto lg:mx-0">
              Cookies, biscuits et douceurs faits maison,
              <br className="hidden sm:block" /> sur commande à Arès.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a
                href="#contact"
                className="inline-block px-8 py-3.5 bg-terracotta text-cream-light font-body text-sm rounded-full hover:bg-terracotta-light transition-colors duration-300"
              >
                Passer commande
              </a>
              <a
                href="#produits"
                className="inline-block px-8 py-3.5 border border-brown/25 text-brown font-body text-sm rounded-full hover:border-terracotta hover:text-terracotta transition-colors duration-300"
              >
                Découvrir les produits
              </a>
            </motion.div>

            {/* Cercles mobiles — visibles uniquement sous lg */}
            <div className="md:hidden flex justify-center items-end gap-3 mt-10">
              {MOBILE_CIRCLES.map((p, i) => (
                <motion.div
                  key={p.src}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex-shrink-0 rounded-full overflow-hidden"
                  style={{
                    width: p.dia,
                    height: p.dia,
                    boxShadow: "0 4px 18px rgba(61,43,31,0.18)",
                    outline: "2px solid rgba(245,237,216,0.8)",
                  }}
                >
                  <Image src={p.src} alt={p.alt} fill className="object-cover" sizes="120px" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Colonne droite : collage de bulles — desktop uniquement */}
          <div className="hidden md:flex flex-none items-center justify-center">
            <div className="relative" style={{ width: 420, height: 570 }}>
              {COLLAGE.map((p) => (
                <motion.div
                  key={p.src}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.08, zIndex: 20 }}
                  className="absolute rounded-full overflow-hidden cursor-pointer"
                  style={{
                    width: p.dia,
                    height: p.dia,
                    top: p.top,
                    left: p.left,
                    boxShadow: "0 4px 18px rgba(61,43,31,0.18)",
                    outline: "2px solid rgba(245,237,216,0.8)",
                    transition: "box-shadow 0.3s ease, outline-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(181,100,74,0.32)";
                    (e.currentTarget as HTMLElement).style.outlineColor = "rgba(181,100,74,0.6)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(61,43,31,0.18)";
                    (e.currentTarget as HTMLElement).style.outlineColor = "rgba(245,237,216,0.8)";
                  }}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    className="object-cover pointer-events-none"
                    sizes="200px"
                  />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Indicateur de défilement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-body text-[10px] text-brown-light tracking-[0.2em] uppercase">Défiler</span>
        <motion.div
          animate={{ scaleY: [1, 0.3, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="w-px h-10 bg-caramel origin-top"
        />
      </motion.div>
    </section>
  );
}
