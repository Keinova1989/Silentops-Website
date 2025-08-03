'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-silent-muted/30 border-t border-silent-accent/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-space-grotesk text-2xl font-bold text-white mb-4">
              SilentOps™
            </h3>
            <p className="text-gray-300 mb-4">
              L'infrastructure élégante derrière l'impact
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a 
                href="https://linkedin.com/company/silentops" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-silent-accent transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="mailto:contact@silentops.io" 
                className="text-gray-400 hover:text-silent-accent transition-colors"
                aria-label="Email"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left">
            <h4 className="font-space-grotesk text-lg font-semibold text-white mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-gray-300">
              <p>
                <a 
                  href="mailto:contact@silentops.io" 
                  className="hover:text-silent-accent transition-colors"
                >
                  contact@silentops.io
                </a>
              </p>
              <p>Paris, France</p>
              <p>Disponible en Europe</p>
            </div>
          </div>

          {/* Services */}
          <div className="text-center md:text-left">
            <h4 className="font-space-grotesk text-lg font-semibold text-white mb-4">
              Services
            </h4>
            <div className="space-y-2 text-gray-300">
              <p>• Silent Sprint (MVP)</p>
              <p>• Silent Stack (Refonte)</p>
              <p>• Silent Loop (CTO)</p>
              <p>• Silent Check (Audit)</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-silent-accent/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} SilentOps™. Tous droits réservés.
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a 
                href="/mentions-legales" 
                className="text-gray-400 hover:text-silent-accent transition-colors"
              >
                Mentions légales
              </a>
              <a 
                href="/confidentialite" 
                className="text-gray-400 hover:text-silent-accent transition-colors"
              >
                Confidentialité
              </a>
              <a 
                href="/cgv" 
                className="text-gray-400 hover:text-silent-accent transition-colors"
              >
                CGV
              </a>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8 pt-8 border-t border-silent-accent/20">
          <p className="text-gray-300 mb-4">
            Prêt à transformer votre infrastructure ?
          </p>
          <a 
            href="#audit" 
            className="inline-flex items-center px-6 py-3 bg-silent-accent text-silent-dark font-semibold rounded-lg hover:bg-silent-accent/90 transition-colors"
          >
            Réserver un audit gratuit
          </a>
        </div>
      </div>
    </footer>
  );
} 