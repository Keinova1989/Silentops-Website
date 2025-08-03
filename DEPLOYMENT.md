# Guide de Déploiement - SilentOps™

## 🚀 Déploiement sur Vercel (Recommandé)

### 1. Préparation
```bash
# Vérifier que tout fonctionne
npm run build
npm run lint
```

### 2. Connexion GitHub
1. Aller sur [vercel.com](https://vercel.com)
2. Se connecter avec GitHub
3. Cliquer sur "New Project"
4. Sélectionner le repository `silentops-website`

### 3. Configuration Vercel
- **Framework Preset** : Next.js
- **Root Directory** : `./` (par défaut)
- **Build Command** : `npm run build`
- **Output Directory** : `.next`
- **Install Command** : `npm install`

### 4. Variables d'environnement
```env
NEXT_PUBLIC_SITE_URL=https://silentops.io
NEXT_PUBLIC_CONTACT_EMAIL=contact@silentops.io
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/votre-username/silent-check
```

### 5. Déploiement
- Cliquer sur "Deploy"
- Attendre la fin du build
- Vérifier que le site fonctionne

### 6. Domaine personnalisé
1. Aller dans "Settings" → "Domains"
2. Ajouter `silentops.io`
3. Configurer les DNS selon les instructions Vercel

## 🎨 Déploiement sur Framer

### 1. Préparation
```bash
# Vérifier la configuration Framer
cat framer.config.js
```

### 2. Connexion Framer
1. Aller sur [framer.com](https://framer.com)
2. Se connecter avec GitHub
3. Cliquer sur "New Site"
4. Sélectionner "Import from GitHub"

### 3. Configuration Framer
- **Repository** : `silentops-website`
- **Branch** : `main`
- **Build Command** : `npm run build`
- **Output Directory** : `.next`

### 4. Variables d'environnement
Dans Framer, aller dans "Settings" → "Environment Variables" :
```env
NEXT_PUBLIC_SITE_URL=https://silentops.framer.app
NEXT_PUBLIC_CONTACT_EMAIL=contact@silentops.io
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/votre-username/silent-check
```

### 5. Déploiement
- Cliquer sur "Deploy"
- Attendre la fin du build
- Tester le site

## 🔧 Configuration avancée

### Headers de sécurité (Vercel)
Le fichier `vercel.json` est déjà configuré avec :
- Protection XSS
- Protection clickjacking
- Headers de sécurité

### Redirections
```json
{
  "redirects": [
    {
      "source": "/mentions-legales",
      "destination": "/",
      "permanent": false
    }
  ]
}
```

### Optimisations
- **Images** : Optimisées automatiquement par Next.js
- **Fonts** : Google Fonts avec display swap
- **CSS** : Minifié et optimisé
- **JavaScript** : Bundle splitting automatique

## 📊 Analytics et Monitoring

### Google Analytics
1. Créer un compte GA4
2. Ajouter le tracking code dans `layout.tsx`
3. Configurer les événements personnalisés

### Vercel Analytics
1. Activer dans les paramètres Vercel
2. Configurer les événements de conversion

### Monitoring
- **Uptime** : Vercel Status
- **Performance** : Lighthouse CI
- **Erreurs** : Sentry (optionnel)

## 🔒 Sécurité

### HTTPS
- Automatique sur Vercel
- Obligatoire en production

### Headers de sécurité
- CSP (Content Security Policy)
- HSTS (HTTP Strict Transport Security)
- X-Frame-Options
- X-Content-Type-Options

### Variables d'environnement
- Ne jamais commiter les secrets
- Utiliser les variables Vercel/Framer

## 📱 Performance

### Lighthouse Score cible
- **Performance** : 95+
- **Accessibility** : 100
- **Best Practices** : 100
- **SEO** : 100

### Optimisations
- **Images** : WebP format
- **Fonts** : Preload critical fonts
- **CSS** : Purge unused styles
- **JS** : Tree shaking

## 🚨 Troubleshooting

### Erreurs de build
```bash
# Nettoyer le cache
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

### Problèmes de déploiement
1. Vérifier les logs Vercel/Framer
2. Tester en local : `npm run dev`
3. Vérifier les variables d'environnement

### Problèmes de performance
1. Analyser avec Lighthouse
2. Optimiser les images
3. Réduire la taille des bundles

## 📞 Support

### Vercel
- **Documentation** : [vercel.com/docs](https://vercel.com/docs)
- **Support** : [vercel.com/support](https://vercel.com/support)

### Framer
- **Documentation** : [framer.com/docs](https://framer.com/docs)
- **Support** : [framer.com/support](https://framer.com/support)

### SilentOps™
- **Email** : contact@silentops.io
- **Urgence** : +33 1 XX XX XX XX

---

*Dernière mise à jour : Août 2024* 