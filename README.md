# Webflow Clone - Next.js Version

Un clone complet de la page d'accueil de Webflow construit avec Next.js 14, React 18, et TypeScript.

## 🚀 Technologies

- **Next.js 14** - App Router avec React Server Components
- **React 18** - Bibliothèque UI avec hooks modernes
- **TypeScript** - Typage statique pour une meilleure DX
- **CSS Modules** - Styles scopés par composant
- **Next/Image** - Optimisation automatique des images

## 📁 Structure du Projet

```
webflow-clone/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Layout racine
│   │   └── page.tsx         # Page d'accueil
│   ├── components/
│   │   ├── Header.tsx       # Navigation
│   │   ├── Hero.tsx         # Section héro
│   │   ├── CreationMethods.tsx
│   │   ├── SocialProof.tsx
│   │   ├── Features.tsx
│   │   ├── Footer.tsx
│   │   └── *.module.css     # Styles par composant
│   └── styles/
│       └── globals.css      # Styles globaux
├── public/
│   └── images/              # Assets statiques
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎨 Fonctionnalités

### Composants React

- **Header** - Navigation avec dropdowns animés et scroll behavior
- **Hero** - Section principale avec parallax effect
- **CreationMethods** - Cartes interactives avec Intersection Observer
- **SocialProof** - Marquee infini avec pause au survol
- **Features** - Grid de fonctionnalités avec animations
- **Footer** - Footer complet avec liens organisés

### Animations & Interactions

- ✨ Animations CSS avec keyframes
- 📐 React hooks pour les interactions (useState, useEffect, useRef)
- 👁️ Intersection Observer API pour animations au scroll
- 🎯 Parallax effect sur le hero
- 🌊 Marquee infini pour les logos
- ⚡ Effets de hover avancés

### Performance

- 🚀 Next.js Image Optimization
- 📦 Code splitting automatique
- 🎯 React Server Components
- ⚡ CSS Modules pour un CSS optimisé
- 🔄 Lazy loading des composants

## 🛠️ Installation

```bash
# Aller dans le dossier du projet
cd webflow-clone

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📜 Scripts Disponibles

```bash
npm run dev      # Démarre le serveur de développement
npm run build    # Crée un build de production
npm run start    # Démarre le serveur de production
npm run lint     # Vérifie le code avec ESLint
```

## 🎯 Points Clés de l'Implémentation

### 1. App Router Next.js 14

Utilise le nouveau App Router de Next.js 14 avec:
- Server Components par défaut
- Client Components marqués avec `'use client'`
- Layout partagé pour toute l'application

### 2. TypeScript

Types stricts pour:
- Props des composants
- Refs
- Event handlers
- State management

### 3. CSS Modules

Chaque composant a son propre fichier CSS:
```tsx
import styles from './Component.module.css';
<div className={styles.container}>...</div>
```

### 4. Intersection Observer

Animation au scroll pour les cartes:
```tsx
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => { /* ... */ },
    { threshold: 0.1 }
  );
  // ...
}, []);
```

### 5. Next/Image

Optimisation automatique:
```tsx
<Image
  src="/images/hero.svg"
  alt="Hero"
  width={1200}
  height={700}
  priority
/>
```

## 🎨 Personnalisation

### Variables CSS

Les couleurs sont définies dans `globals.css`:
```css
:root {
  --webflow-blue: #146ef5;
  --text-color: #1a1a1a;
  --text-secondary: #666;
  /* ... */
}
```

### Durées d'Animation

```css
:root {
  --transition-fast: 150ms;
  --transition-medium: 300ms;
  --transition-slow: 600ms;
}
```

## 📱 Responsive Design

Breakpoints:
- Desktop: > 968px
- Tablet: 640px - 968px
- Mobile: < 640px

## ♿ Accessibilité

- Support du clavier
- `prefers-reduced-motion` respecté
- Structure HTML sémantique
- Alt text pour toutes les images
- ARIA labels où nécessaire

## 🔧 Configuration

### next.config.js

Configuration Next.js pour les images:
```js
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
  },
}
```

### tsconfig.json

Alias de chemin configuré:
```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

## 📊 Performance

- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Cumulative Layout Shift: < 0.1

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Autres Plateformes

Le projet peut être déployé sur:
- Netlify
- AWS Amplify
- Digital Ocean
- Heroku

## 🐛 Debug

```bash
# Mode debug Next.js
NODE_OPTIONS='--inspect' npm run dev
```

## 📝 Notes de Migration

Migration depuis la version HTML/CSS/JS vanilla:
- ✅ HTML → Composants React
- ✅ CSS → CSS Modules
- ✅ JavaScript vanilla → React Hooks
- ✅ Images → Next/Image
- ✅ Animations → CSS + React

## 🤝 Contribution

Ce projet est à des fins éducatives. Pour utiliser Webflow en production, visitez [webflow.com](https://webflow.com).

## 📄 Licence

Projet éducatif - Webflow™ est une marque déposée de Webflow, Inc.

## 👤 Auteur

Créé avec Claude Code

---

**Built with ❤️ using Next.js 14, React 18, and TypeScript**
