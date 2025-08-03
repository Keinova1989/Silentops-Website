'use client';

export default function ValueProposition() {
  const valuePoints = [
    {
      title: "Design stratégique + UX",
      description: "Architecture centrée utilisateur avec une approche stratégique du design system"
    },
    {
      title: "Zéro dette opérationnelle",
      description: "Systèmes optimisés pour éviter l'accumulation de dette technique"
    },
    {
      title: "Systèmes documentés",
      description: "Documentation complète et maintenance facilitée pour votre équipe"
    },
    {
      title: "Discrétion, robustesse, scalabilité",
      description: "Approche confidentielle avec des solutions robustes et évolutives"
    }
  ];

  return (
    <section id="value" className="py-20 px-4 sm:px-6 lg:px-8 bg-silent-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-space-grotesk text-3xl lg:text-5xl font-bold text-white mb-6">
            Notre Différenciation
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            L'excellence technique au service de votre croissance
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Value points */}
          <div className="space-y-8">
            {valuePoints.map((point, index) => (
              <div 
                key={index}
                className="flex items-start space-x-4 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 w-12 h-12 bg-silent-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-silent-accent text-xl font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-space-grotesk text-xl font-semibold text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right side - Visual element */}
          <div className="relative">
            <div className="bg-silent-muted/30 backdrop-blur-sm border border-silent-accent/20 rounded-2xl p-8 lg:p-12">
              <div className="text-center">
                <div className="text-6xl mb-6">🎯</div>
                <h3 className="font-space-grotesk text-2xl font-bold text-white mb-4">
                  Philosophie SilentOps™
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  "On ne voit rien. Mais tout fonctionne mieux."
                </p>
                <div className="flex justify-center space-x-4 text-sm text-gray-400">
                  <span>• Discrétion</span>
                  <span>• Efficacité</span>
                  <span>• Excellence</span>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-silent-accent/30 rounded-full animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-silent-accent/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-lg text-gray-300 mb-6">
            Prêt à transformer votre infrastructure ?
          </p>
          <button className="inline-flex items-center px-8 py-4 bg-silent-accent text-silent-dark font-space-grotesk font-semibold text-lg rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-silent-accent/25">
            Découvrir nos services
          </button>
        </div>
      </div>
    </section>
  );
} 