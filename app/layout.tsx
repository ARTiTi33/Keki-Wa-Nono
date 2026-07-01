import type { Metadata } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Keki Wa Nono — Pâtisserie artisanale à Arès",
  description:
    "Cookies, biscuits, meringues et sablés faits maison sur commande. Noémie prépare ses douceurs artisanales à Arès, sur le Bassin d'Arcachon.",
  keywords: [
    "cookies artisanaux",
    "biscuits maison",
    "pâtisserie Arès",
    "Bassin d'Arcachon",
    "commande gâteaux",
    "bredele alsacien",
    "meringues artisanales",
    "sablés personnalisés",
  ],
  openGraph: {
    title: "Keki Wa Nono — Pâtisserie artisanale à Arès",
    description:
      "Cookies, biscuits et douceurs faits maison, sur commande à Arès, sur le Bassin d'Arcachon.",
    locale: "fr_FR",
    type: "website",
    siteName: "Keki Wa Nono",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${lora.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
