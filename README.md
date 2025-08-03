# SilentOps™ - Site Web Premium

Site web one-page élégant pour l'agence SilentOps™, spécialisée dans les services haut de gamme de développement et d'infrastructure.

## 🎯 Objectif

Présenter les services premium de SilentOps™ (MVP no-code, automatisation, shadow CTO) et générer des leads qualifiés via un audit gratuit "Silent Check".

## 🎨 Design

### Charte graphique
- **Fond global** : `#0A3D2E` (vert sombre)
- **Couleur d'accent** : `#4BBF7A` (vert clair)
- **Typographies** :
  - Titres : Space Grotesk
  - Texte courant : Inter

### Ton
Élégant, discret, technique, inspiré du luxe et de l'architecture logicielle.

## 🏗️ Architecture

### Technologies
- **Framework** : Next.js 14 avec App Router
- **Styling** : Tailwind CSS
- **Typographie** : Google Fonts (Space Grotesk + Inter)
- **Animations** : CSS custom + Tailwind
- **Responsive** : Mobile-first design

### Structure
```
src/
├── app/
│   ├── layout.tsx          # Layout principal avec métadonnées SEO
│   ├── page.tsx            # Page principale
│   └── globals.css         # Styles globaux
├── components/
│   ├── Navigation.tsx      # Navigation fixe
│   ├── Hero.tsx           # Section hero
│   ├── Services.tsx       # Offres (Sprint, Stack, Loop)
│   ├── ValueProposition.tsx # Différenciation
│   ├── Testimonials.tsx   # Témoignages clients
│   ├── AuditSection.tsx   # Formulaire audit + Calendly
│   └── Footer.tsx         # Footer avec contacts
└── tailwind.config.ts     # Configuration Tailwind
```

## 🚀 Fonctionnalités

### ✅ Implémentées
- [x] Design responsive (mobile/tablette/desktop)
- [x] Navigation fluide avec scroll smooth
- [x] Animations au scroll et hover
- [x] Formulaire de contact fonctionnel
- [x] Intégration Calendly (préparée)
- [x] SEO optimisé (meta, title, description)
- [x] Google Fonts intégrées
- [x] Performance optimisée

### 🔄 Sections
1. **Hero** - Titre impactant + CTA principal
2. **Services** - 3 offres (Sprint, Stack, Loop)
3. **Valeur ajoutée** - Checklist différenciante
4. **Témoignages** - Slider automatique
5. **Audit Silent Check** - Formulaire + Calendly
6. **Footer** - Contacts + liens légaux

## 🎯 Audience cible

- Fondateurs de startups (Seed → Série B)
- CTO / Head of Product / COO
- PME en transformation digitale
- Profils LinkedIn sensibles à la scalabilité

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm run build
# Déployer sur Vercel avec GitHub
```

### Framer
1. Connecter le repository GitHub
2. Configurer le build : `npm run build`
3. Output directory : `.next`

### Variables d'environnement
```env
NEXT_PUBLIC_CALENDLY_URL=votre_url_calendly
NEXT_PUBLIC_CONTACT_EMAIL=contact@silentops.io
```

## 📱 Responsive

- **Mobile** : < 768px
- **Tablet** : 768px - 1024px
- **Desktop** : > 1024px

## 🎨 Animations

- **Fade In** : Apparition progressive des sections
- **Slide Up** : Animation de montée des éléments
- **Float** : Éléments flottants subtils
- **Hover** : Effets au survol des boutons

## 🔧 Configuration

### Tailwind CSS
```typescript
// tailwind.config.ts
colors: {
  silent: {
    dark: "#0A3D2E",
    accent: "#4BBF7A",
    light: "#E8F5E8",
    muted: "#1A5A3E",
  }
}
```

### Google Fonts
```typescript
// layout.tsx
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
```

## 📊 Performance

- **Lighthouse Score** : 95+ (cible)
- **Core Web Vitals** : Optimisés
- **Images** : Optimisées et compressées
- **Fonts** : Google Fonts avec display swap

## 🔒 Sécurité

- **HTTPS** : Obligatoire en production
- **CSP** : Headers de sécurité
- **SEO** : Meta tags complets
- **Accessibilité** : ARIA labels et focus

## 📈 Analytics (Optionnel)

```typescript
// Intégration Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## 🛠️ Développement

```bash
# Installation
npm install

# Développement
npm run dev

# Build
npm run build

# Production
npm start

# Lint
npm run lint
```

## 📝 TODO

- [ ] Intégration Calendly réelle
- [ ] Analytics (Google Analytics)
- [ ] Tests unitaires
- [ ] Optimisation images
- [ ] PWA (Progressive Web App)
- [ ] Blog section
- [ ] Case studies

## 📞 Contact

- **Email** : contact@silentops.io
- **LinkedIn** : [SilentOps™](https://linkedin.com/company/silentops)
- **Localisation** : Paris, France

---

© 2024 SilentOps™. Tous droits réservés.
