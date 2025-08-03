'use client';

import { useState } from 'react';

export default function AuditSection() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici vous pouvez intégrer votre logique d'envoi de formulaire
    console.log('Form submitted:', formData);
    alert('Merci ! Nous vous recontacterons dans les 24h.');
  };

  return (
    <section id="audit" className="py-20 px-4 sm:px-6 lg:px-8 bg-silent-muted/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-space-grotesk text-3xl lg:text-5xl font-bold text-white mb-6">
            🧠 Silent Check
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Audit gratuit de 20 minutes pour identifier les frictions invisibles dans vos systèmes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Benefits */}
          <div className="space-y-8">
            <div className="bg-silent-muted/30 backdrop-blur-sm border border-silent-accent/20 rounded-xl p-6">
              <h3 className="font-space-grotesk text-xl font-semibold text-white mb-4">
                Ce que vous obtenez
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-silent-accent mr-3 mt-1">✓</span>
                  <span className="text-gray-300">Analyse de votre stack technique actuelle</span>
                </li>
                <li className="flex items-start">
                  <span className="text-silent-accent mr-3 mt-1">✓</span>
                  <span className="text-gray-300">Identification des goulots d'étranglement</span>
                </li>
                <li className="flex items-start">
                  <span className="text-silent-accent mr-3 mt-1">✓</span>
                  <span className="text-gray-300">Recommandations d'optimisation prioritaires</span>
                </li>
                <li className="flex items-start">
                  <span className="text-silent-accent mr-3 mt-1">✓</span>
                  <span className="text-gray-300">Roadmap personnalisée pour votre transformation</span>
                </li>
              </ul>
            </div>

            <div className="bg-silent-muted/30 backdrop-blur-sm border border-silent-accent/20 rounded-xl p-6">
              <h3 className="font-space-grotesk text-xl font-semibold text-white mb-4">
                Pour qui ?
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Fondateurs de startups (Seed → Série B)</li>
                <li>• CTO / Head of Product / COO</li>
                <li>• PME en transformation digitale</li>
                <li>• Équipes techniques en croissance</li>
              </ul>
            </div>
          </div>

          {/* Right side - Contact form or Calendly */}
          <div className="bg-silent-muted/30 backdrop-blur-sm border border-silent-accent/20 rounded-xl p-8">
            <div className="text-center mb-6">
              <h3 className="font-space-grotesk text-2xl font-semibold text-white mb-2">
                Réservez votre audit
              </h3>
              <p className="text-gray-300">
                Gratuit • 20 minutes • Sans engagement
              </p>
            </div>

            {/* Toggle between Calendly and form */}
            <div className="flex justify-center mb-6">
              <div className="bg-silent-dark rounded-lg p-1">
                <button
                  onClick={() => setIsFormVisible(false)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    !isFormVisible 
                      ? 'bg-silent-accent text-silent-dark' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Calendly
                </button>
                <button
                  onClick={() => setIsFormVisible(true)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    isFormVisible 
                      ? 'bg-silent-accent text-silent-dark' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Formulaire
                </button>
              </div>
            </div>

            {!isFormVisible ? (
              /* Calendly integration */
              <div className="text-center">
                <div className="bg-silent-accent/10 rounded-lg p-8 mb-6">
                  <div className="text-4xl mb-4">📅</div>
                  <p className="text-gray-300 mb-4">
                    Choisissez un créneau qui vous convient
                  </p>
                  <button className="inline-flex items-center px-6 py-3 bg-silent-accent text-silent-dark font-semibold rounded-lg hover:bg-silent-accent/90 transition-colors">
                    Ouvrir Calendly
                  </button>
                </div>
                <p className="text-xs text-gray-400">
                  Ou contactez-nous directement via le formulaire
                </p>
              </div>
            ) : (
              /* Contact form */
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-silent-dark border border-silent-accent/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-silent-accent focus:ring-1 focus:ring-silent-accent"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email professionnel *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-silent-dark border border-silent-accent/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-silent-accent focus:ring-1 focus:ring-silent-accent"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-silent-dark border border-silent-accent/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-silent-accent focus:ring-1 focus:ring-silent-accent"
                    placeholder="Nom de votre entreprise"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message (optionnel)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-silent-dark border border-silent-accent/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-silent-accent focus:ring-1 focus:ring-silent-accent resize-none"
                    placeholder="Décrivez brièvement votre situation actuelle..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-silent-accent text-silent-dark font-semibold rounded-lg hover:bg-silent-accent/90 transition-colors"
                >
                  Réserver mon audit gratuit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
} 