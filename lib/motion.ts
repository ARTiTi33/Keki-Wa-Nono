import type { Transition, Variants } from "framer-motion";

// Courbe d'accélération douce, utilisée dans tout le site
export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const transBase: Transition = { duration: 0.85, ease };
export const transFast: Transition = { duration: 0.65, ease };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: transBase },
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.35 } },
};
