export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brown text-cream/70 py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 pb-10 border-b border-cream/10">
          {/* Marque */}
          <div>
            <p className="font-heading text-cream text-3xl mb-3">Keki Wa Nono</p>
            <p className="font-body text-sm leading-relaxed">
              Pâtisserie artisanale,
              <br />
              sur commande à Arès.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-body text-xs text-cream/50 uppercase tracking-widest mb-4">
              Navigation
            </p>
            <ul className="space-y-2 font-body text-sm" role="list">
              <li><a href="#histoire" className="hover:text-cream transition-colors duration-200">L'histoire</a></li>
              <li><a href="#produits" className="hover:text-cream transition-colors duration-200">Les produits</a></li>
              <li><a href="#galerie" className="hover:text-cream transition-colors duration-200">Galerie</a></li>
              <li><a href="#contact" className="hover:text-cream transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body text-xs text-cream/50 uppercase tracking-widest mb-4">
              Contact
            </p>
            <address className="font-body text-sm not-italic space-y-2">
              <p>
                <a href="tel:+33613196888" className="hover:text-cream transition-colors duration-200">
                  06 13 19 68 88
                </a>
              </p>
              <p>
                <a href="mailto:kekiwanono@gmail.com" className="hover:text-cream transition-colors duration-200">
                  kekiwanono@gmail.com
                </a>
              </p>
              <p>Arès — Bassin d'Arcachon</p>
              <p>
                <a
                  href="https://www.instagram.com/kekiwanono/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors duration-200"
                >
                  @kekiwanono
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Mentions légales */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 font-body text-xs text-cream/40">
          <p>© {year} Keki Wa Nono — Tous droits réservés</p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
            <p>SIRET&nbsp;: 999 573 439 00018</p>
            <p>Activité exercée à domicile — pas de boutique ouverte au public</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
