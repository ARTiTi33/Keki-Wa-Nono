"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ease } from "@/lib/motion";

const PRODUITS: {
  id: string;
  nom: string;
  description: string;
  image: string;
  dualImage?: string;
  tag: string | null;
}[] = [
  {
    id: "cookies",
    nom: "Cookies",
    description: "Moelleux, généreux, déclinés en multiples saveurs et formats.",
    image: "/images/produit-cookies.jpg",
    tag: "Le produit phare",
  },
  {
    id: "anniversaire",
    nom: "Cookie cake & Number cake",
    description: "Un gâteau d'anniversaire entièrement en cookies ou en chiffres, entièrement personnalisable.",
    image: "/images/produit-cookie-cake.png",
    dualImage: "/images/produit-number-cake.png",
    tag: "Anniversaire",
  },
  {
    id: "biscuits",
    nom: "Biscuits secs",
    description: "Croustillants et délicats, parfaits pour accompagner le thé ou le café.",
    image: "/images/produit-biscuits.jpg",
    tag: null,
  },
  {
    id: "meringues",
    nom: "Meringues",
    description: "Légères et aériennes, en version nature ou aux saveurs du moment.",
    image: "/images/produit-meringues.jpg",
    tag: null,
  },
  {
    id: "sables",
    nom: "Sablés personnalisés",
    description: "Des sablés aux formes et décors sur mesure, pour toutes les occasions.",
    image: "/images/produit-sables.jpg",
    tag: null,
  },
  {
    id: "sables-noel",
    nom: "Sablés de Noël",
    description: "Les Bredele alsaciens de la grand-mère, pour les fêtes.",
    image: "/images/produit-sables-noel.jpg",
    tag: "Fêtes de fin d'année",
  },
];

function ProductCard({
  nom,
  description,
  image,
  dualImage,
  tag,
  delay = 0,
}: {
  nom: string;
  description: string;
  image: string;
  dualImage?: string;
  tag: string | null;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease }}
      className="group relative bg-cream-light rounded-2xl overflow-hidden hover:shadow-[0_10px_36px_rgba(61,43,31,0.13)] transition-shadow duration-500 flex flex-col"
    >
      {tag && (
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-terracotta/90 text-cream-light text-[10px] font-body tracking-wide rounded-full">
          {tag}
        </span>
      )}

      {/* Zone image — simple ou double côte à côte */}
      <div className="relative aspect-square overflow-hidden">
        {dualImage ? (
          <div className="flex h-full w-full">
            <div className="relative flex-1 overflow-hidden">
              <Image
                src={image}
                alt={`${nom} — cookie cake`}
                fill
                className="object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                sizes="(max-width: 640px) 25vw, 16vw"
              />
            </div>
            <div className="relative flex-1 overflow-hidden border-l-2 border-cream/60">
              <Image
                src={dualImage}
                alt={`${nom} — number cake`}
                fill
                className="object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                sizes="(max-width: 640px) 25vw, 16vw"
              />
            </div>
          </div>
        ) : (
          <Image
            src={image}
            alt={nom}
            fill
            className="object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        )}
      </div>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="font-heading text-xl text-brown">{nom}</h3>
        <p className="font-body text-xs text-brown-light leading-relaxed flex-1">{description}</p>
        <p className="font-body text-[10px] text-caramel tracking-wide uppercase mt-2">Sur devis</p>
      </div>
    </motion.div>
  );
}

export default function Produits() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px" });

  return (
    <section id="produits" className="py-28 md:py-40 bg-cream scroll-mt-20">
      <div className="max-w-5xl mx-auto px-8 md:px-12">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-14 md:mb-16"
        >
          <p className="font-body text-caramel text-xs tracking-[0.25em] uppercase mb-5">
            Les produits
          </p>
          <h2 className="font-heading text-[clamp(2.6rem,6vw,4.2rem)] text-brown leading-tight">
            Des douceurs faites maison,
            <br />
            <em className="text-terracotta not-italic">sur commande</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {PRODUITS.map((p, i) => (
            <ProductCard key={p.id} {...p} delay={i * 0.08} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-10 text-center"
        >
          <a
            href="#contact"
            className="inline-block px-8 py-3.5 bg-terracotta text-cream-light font-body text-sm rounded-full hover:bg-terracotta-light transition-colors duration-300"
          >
            Passer commande
          </a>
          <p className="mt-4 font-body text-xs text-brown-light/55 italic">
            Une option sans gluten est à l'étude — n'hésitez pas à nous en parler.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
