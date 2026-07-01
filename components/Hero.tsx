"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/motion";

const FILIGREE = `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 3 L37 20 L20 37 L3 20 Z' fill='none' stroke='%233D2B1F' stroke-width='0.8'/%3E%3Cpath d='M20 11 L29 20 L20 29 L11 20 Z' fill='none' stroke='%233D2B1F' stroke-width='0.4'/%3E%3C/svg%3E")`;

const PHOTOS: { src: string; alt: string; dia: number; top: number; left: number; delay: number }[] = [
  { src: "/images/produit-cookies.jpg",     alt: "Cookies",          dia: 188, top:  10, left:   5, delay: 0.00 },
  { src: "/images/gallery-07.jpg",          alt: "Réalisation",      dia: 162, top:   0, left: 195, delay: 0.07 },
  { src: "/images/produit-biscuits.jpg",    alt: "Biscuits",         dia: 106, top: 185, left:   0, delay: 0.14 },
  { src: "/images/produit-sables.jpg",      alt: "Sablés",           dia: 136, top: 168, left: 112, delay: 0.21 },
  { src: "/images/produit-meringues.jpg",   alt: "Meringues",        dia: 106, top: 150, left: 255, delay: 0.28 },
  { src: "/images/gallery-01.jpg",          alt: "Réalisation",      dia: 114, top: 296, left:  20, delay: 0.35 },
  { src: "/images/produit-sables-noel.jpg", alt: "Sablés de Noël",   dia: 101, top: 258, left: 230, delay: 0.42 },
  { src: "/images/gallery-06.jpg",          alt: "Réalisation",      dia:  91, top: 258, left: 335, delay: 0.49 },
  { src: "/images/gallery-03.jpg",          alt: "Réalisation",      dia:  97, top: 418, left:  10, delay: 0.56 },
  { src: "/images/gallery-02.jpg",          alt: "Réalisation",      dia: 117, top: 406, left: 108, delay: 0.63 },
  { src: "/images/gallery-09.jpg",          alt: "Réalisation",      dia:  93, top: 400, left: 242, delay: 0.70 },
  { src: "/images/gallery-04.jpg",          alt: "Réalisation",      dia:  80, top: 412, left: 350, delay: 0.77 },
  { src: "/images/gallery-08.jpg",          alt: "Réalisation",      dia:  71, top: 515, left:  72, delay: 0.84 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{ backgroundImage: FILIGREE, backgroundSize: "40px 40px" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-8 md:px-12 pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">

        {/* Texte */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="order-2 lg:order-1 text-center lg:text-left"
        >
          <motion.p variants={fadeUp} className="font-body text-caramel text-xs tracking-[0.25em] uppercase mb-5">
            Pâtisserie artisanale · Arès · Bassin d'Arcachon
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-heading text-[clamp(3.5rem,9vw,6.5rem)] text-brown leading-[0.9] mb-6">
            Keki<br />
            <em className="not-italic text-terracotta">Wa Nono</em>
          </motion.h1>
          <motion.p variants={fadeUp} className="font-body text-lg text-brown-light leading-relaxed mb-10 max-w-sm mx-auto lg:mx-0">
            Cookies, biscuits et douceurs faits maison,
            <br className="hidden sm:block" /> sur commande à Arès.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <a href="#contact" className="inline-block px-8 py-3.5 bg-terracotta text-cream-light font-body text-sm rounded-full hover:bg-terracotta-light transition-colors duration-300">
              Passer commande
            </a>
            <a href="#produits" className="inline-block px-8 py-3.5 border border-brown/25 text-brown font-body text-sm rounded-full hover:border-terracotta hover:text-terracotta transition-colors duration-300">
              Découvrir les produits
            </a>
          </motion.div>
        </motion.div>

        {/* Mosaïque de photos */}
        <div className="order-1 lg:order-2 flex items-center justify-center">
          <div className="relative" style={{ width: 480, height: 600 }}>
            {PHOTOS.map((p) => (
              <motion.div
                key={p.src}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.1, zIndex: 20 }}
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

      {/* Indicateur de défilement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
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
