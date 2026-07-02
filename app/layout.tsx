import type { Metadata } from "next";
import { Fraunces, Lora } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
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
    <html lang="fr" className={`${fraunces.variable} ${lora.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
