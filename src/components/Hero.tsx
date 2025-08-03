'use client';

import { useState } from 'react';

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-silent-dark via-silent-muted to-silent-dark opacity-90"></div>
      
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-silent-accent rounded-full animate-float opacity-30"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-silent-accent rounded-full animate-float opacity-20" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-silent-accent rounded-full animate-float opacity-25" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="font-space-grotesk text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="block text-white">L'INFRASTRUCTURE</span>
            <span className="block text-silent-accent">ÉLÉGANTE</span>
            <span className="block text-white">DERRIÈRE L'IMPACT</span>
          </h1>
          
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            MVP no-code, automatisations, shadow CTO. 
            <br className="hidden sm:block" />
            Services haut de gamme pour startups et PME en transformation digitale.
          </p>

          <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative inline-flex items-center px-8 py-4 bg-silent-accent text-silent-dark font-space-grotesk font-semibold text-lg rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-silent-accent/25"
          >
            <span className="relative z-10">Réserver un audit Silent Check</span>
            <div className={`absolute inset-0 bg-white rounded-lg transition-transform duration-300 ${isHovered ? 'scale-105' : 'scale-0'}`}></div>
          </button>

          <p className="text-sm text-gray-400 mt-6">
            Audit gratuit • 20 minutes • Sans engagement
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-silent-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-silent-accent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
} 