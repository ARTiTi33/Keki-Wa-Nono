import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Histoire from "@/components/Histoire";
import Produits from "@/components/Produits";
import Galerie from "@/components/Galerie";
import Avis from "@/components/Avis";
import Zone from "@/components/Zone";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Histoire />
        <Produits />
        <Galerie />
        <Avis />
        <Zone />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
