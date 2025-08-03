# Intégration Calendly - SilentOps™

## 🎯 Objectif
Intégrer Calendly dans la section "Silent Check" pour permettre aux visiteurs de réserver directement un audit gratuit.

## 📋 Étapes d'intégration

### 1. Créer un compte Calendly
- Aller sur [calendly.com](https://calendly.com)
- Créer un compte gratuit
- Configurer votre disponibilité

### 2. Créer un événement "Silent Check"
- **Nom** : "Silent Check - Audit gratuit"
- **Durée** : 20 minutes
- **Description** : "Audit gratuit pour identifier les frictions invisibles dans vos systèmes"
- **Questions** :
  - Nom complet *
  - Email professionnel *
  - Entreprise
  - Rôle dans l'entreprise
  - Décrivez brièvement votre situation actuelle

### 3. Obtenir l'URL Calendly
- Copier l'URL de votre événement
- Format : `https://calendly.com/votre-username/silent-check`

### 4. Intégration dans le code

#### Option A : Redirection simple
```typescript
// Dans AuditSection.tsx, remplacer le bouton Calendly
<button 
  onClick={() => window.open('VOTRE_URL_CALENDLY', '_blank')}
  className="inline-flex items-center px-6 py-3 bg-silent-accent text-silent-dark font-semibold rounded-lg hover:bg-silent-accent/90 transition-colors"
>
  Réserver un créneau
</button>
```

#### Option B : Widget Calendly (Recommandé)
1. Installer le package Calendly :
```bash
npm install react-calendly
```

2. Créer un composant CalendlyWidget :
```typescript
// src/components/CalendlyWidget.tsx
import { InlineWidget } from 'react-calendly';

export default function CalendlyWidget() {
  return (
    <InlineWidget
      url="VOTRE_URL_CALENDLY"
      styles={{
        height: '600px',
        width: '100%',
      }}
      pageSettings={{
        backgroundColor: '0A3D2E',
        hideEventTypeDetails: false,
        hideLandingPageDetails: false,
        primaryColor: '4BBF7A',
        textColor: 'ffffff'
      }}
    />
  );
}
```

3. Intégrer dans AuditSection.tsx :
```typescript
import CalendlyWidget from './CalendlyWidget';

// Remplacer la section Calendly par :
{!isFormVisible ? (
  <div className="text-center">
    <div className="bg-silent-accent/10 rounded-lg p-8 mb-6">
      <div className="text-4xl mb-4">📅</div>
      <p className="text-gray-300 mb-4">
        Choisissez un créneau qui vous convient
      </p>
      <CalendlyWidget />
    </div>
  </div>
) : (
  // ... formulaire existant
)}
```

## 🎨 Personnalisation

### Couleurs Calendly
- **Couleur primaire** : `#4BBF7A` (vert accent)
- **Couleur de fond** : `#0A3D2E` (vert sombre)
- **Couleur texte** : `#FFFFFF` (blanc)

### Messages personnalisés
- **Confirmation** : "Merci ! Votre audit Silent Check est confirmé."
- **Rappel** : "Rappel : Votre audit Silent Check dans 1h"
- **Annulation** : "Votre audit Silent Check a été annulé"

## 📊 Analytics

### Suivi des conversions
1. **Google Analytics** : Créer un événement "calendly_booking"
2. **Calendly Analytics** : Activer dans les paramètres
3. **CRM** : Intégrer avec votre CRM (HubSpot, Salesforce, etc.)

### Métriques à suivre
- Nombre de clics sur "Réserver un audit"
- Taux de conversion (clic → réservation)
- Taux de show-up (réservation → présence)
- Qualité des leads (basée sur les réponses au formulaire)

## 🔧 Configuration avancée

### Variables d'environnement
```env
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/votre-username/silent-check
NEXT_PUBLIC_CALENDLY_WIDGET_URL=https://calendly.com/votre-username/silent-check/widget
```

### Intégration CRM
- **Zapier** : Connecter Calendly → CRM
- **Webhooks** : Configurer les notifications
- **API** : Utiliser l'API Calendly pour synchronisation

## 🚀 Déploiement

### Vercel
1. Ajouter les variables d'environnement dans Vercel
2. Redéployer automatiquement

### Framer
1. Configurer les variables d'environnement
2. Tester l'intégration en preview

## 📞 Support

Pour toute question sur l'intégration Calendly :
- **Documentation** : [developers.calendly.com](https://developers.calendly.com)
- **Support** : [calendly.com/support](https://calendly.com/support)
- **SilentOps™** : contact@silentops.io

---

*Dernière mise à jour : Août 2024* 