'use client';

import { useState, useEffect } from 'react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      quote: "On ne voit rien. Mais tout fonctionne mieux.",
      author: "CEO",
      role: "Fondateur",
      company: "Startup B2B"
    },
    {
      quote: "SilentOps™ a transformé notre infrastructure en 3 mois. L'équipe ne s'en rend même pas compte.",
      author: "CTO",
      role: "Directeur Technique",
      company: "Scale-up SaaS"
    },
    {
      quote: "La discrétion et l'efficacité de leur approche nous ont permis de nous concentrer sur notre cœur de métier.",
      author: "COO",
      role: "Directeur Opérationnel",
      company: "PME Tech"
    },
    {
      quote: "Un partenaire technique de confiance qui comprend les enjeux business. Exceptionnel.",
      author: "Head of Product",
      role: "Responsable Produit",
      company: "Startup Fintech"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-space-grotesk text-3xl lg:text-5xl font-bold text-white mb-6">
            Ils nous font confiance
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez ce que nos clients disent de SilentOps™
          </p>
        </div>

        <div className="relative">
          {/* Testimonial card */}
          <div className="bg-silent-muted/30 backdrop-blur-sm border border-silent-accent/20 rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-6xl mb-8">💬</div>
              
              <blockquote className="mb-8">
                <p className="font-space-grotesk text-2xl lg:text-3xl text-white leading-relaxed mb-6">
                  "{testimonials[currentIndex].quote}"
                </p>
                
                <footer className="text-gray-300">
                  <p className="font-semibold text-lg text-silent-accent">
                    {testimonials[currentIndex].author}
                  </p>
                  <p className="text-sm">
                    {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                  </p>
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-silent-accent/20 hover:bg-silent-accent/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            aria-label="Témoignage précédent"
          >
            <span className="text-silent-accent text-xl">←</span>
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-silent-accent/20 hover:bg-silent-accent/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            aria-label="Témoignage suivant"
          >
            <span className="text-silent-accent text-xl">→</span>
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-silent-accent' 
                    : 'bg-silent-accent/30 hover:bg-silent-accent/50'
                }`}
                aria-label={`Aller au témoignage ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl font-space-grotesk font-bold text-silent-accent mb-2">50+</div>
            <div className="text-gray-300">Projets livrés</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-space-grotesk font-bold text-silent-accent mb-2">98%</div>
            <div className="text-gray-300">Satisfaction client</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-space-grotesk font-bold text-silent-accent mb-2">24/7</div>
            <div className="text-gray-300">Support disponible</div>
          </div>
        </div>
      </div>
    </section>
  );
} 