"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const LINKS = [
  { label: "L'histoire", href: "#histoire" },
  { label: "Produits", href: "#produits" },
  { label: "Galerie", href: "#galerie" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-sm shadow-[0_2px_20px_rgba(61,43,31,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-8 md:px-12 py-4 flex items-center justify-between">
        <a href="#" aria-label="Keki Wa Nono — retour en haut">
          <Image
            src="/images/logo.png"
            alt="Logo Keki Wa Nono"
            width={120}
            height={60}
            className="h-14 w-auto object-contain"
            priority
          />
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-body text-sm text-brown-light hover:text-terracotta transition-colors duration-200 tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="px-5 py-2 bg-terracotta text-cream-light text-sm font-body rounded-full hover:bg-terracotta-light transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-terracotta focus-visible:outline-offset-2"
            >
              Commander
            </a>
          </li>
        </ul>

        {/* Burger mobile */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 cursor-pointer"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span
            className={`block h-[1.5px] w-6 bg-brown transition-transform duration-300 origin-center ${
              open ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-brown transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-brown transition-transform duration-300 origin-center ${
              open ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-cream-light border-t border-beige"
          >
            <ul className="flex flex-col py-6 px-6 gap-5" role="list">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={close}
                    className="font-body text-brown text-xl hover:text-terracotta transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href="#contact"
                  onClick={close}
                  className="inline-block px-6 py-2.5 bg-terracotta text-cream-light text-sm font-body rounded-full"
                >
                  Commander
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
