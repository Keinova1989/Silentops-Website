'use client';

import { useState } from 'react';

interface ServiceCardProps {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: string;
  delay: number;
}

function ServiceCard({ title, subtitle, description, features, icon, delay }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative bg-silent-muted/30 backdrop-blur-sm border border-silent-accent/20 rounded-xl p-6 lg:p-8 transition-all duration-500 hover:bg-silent-muted/50 hover:border-silent-accent/40 hover:scale-105"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="animate-slide-up">
        <div className="flex items-center mb-4">
          <div className="text-3xl mr-4">{icon}</div>
          <div>
            <h3 className="font-space-grotesk text-xl lg:text-2xl font-bold text-white mb-1">
              {title}
            </h3>
            <p className="text-silent-accent font-medium">{subtitle}</p>
          </div>
        </div>

        <p className="text-gray-300 mb-6 leading-relaxed">
          {description}
        </p>

        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-300">
              <span className="text-silent-accent mr-2">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        {/* Hover effect */}
        <div className={`absolute inset-0 bg-gradient-to-r from-silent-accent/10 to-transparent rounded-xl transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
      </div>
    </div>
  );
}

export default function Services() {
  const services = [
    {
      title: "Silent Sprint",
      subtitle: "MVP rapide",
      description: "Développement accéléré de votre MVP avec des technologies no-code et low-code pour valider rapidement votre concept.",
      features: [
        "Prototypage en 2-4 semaines",
        "Intégrations no-code",
        "Tests utilisateurs inclus",
        "Documentation complète"
      ],
      icon: "⚡",
      delay: 0
    },
    {
      title: "Silent Stack",
      subtitle: "Refonte complète",
      description: "Modernisation complète de votre stack technique avec une architecture robuste et scalable pour la croissance.",
      features: [
        "Audit technique approfondi",
        "Migration progressive",
        "Monitoring avancé",
        "Formation équipe"
      ],
      icon: "🏗️",
      delay: 200
    },
    {
      title: "Silent Loop",
      subtitle: "CTO long terme",
      description: "Accompagnement continu en tant que shadow CTO pour optimiser vos processus et systèmes sur le long terme.",
      features: [
        "Accompagnement mensuel",
        "Optimisation continue",
        "Veille technologique",
        "Support prioritaire"
      ],
      icon: "🔄",
      delay: 400
    }
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-space-grotesk text-3xl lg:text-5xl font-bold text-white mb-6">
            Nos Offres
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Des solutions sur mesure pour chaque étape de votre transformation digitale
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
} 