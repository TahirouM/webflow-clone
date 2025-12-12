# 🚀 Quick Start - Webflow Clone Next.js

## Installation Rapide

### Option 1: Script Automatique (Recommandé)

```bash
cd /Users/tahirou/Documents/GitHub/EEMI/performance/webflow-clone
./setup.sh
```

Le script va:
- ✅ Vérifier Node.js et npm
- ✅ Corriger les permissions si nécessaire
- ✅ Installer toutes les dépendances
- ✅ Vous donner les commandes pour démarrer

### Option 2: Installation Manuelle

```bash
# 1. Naviguer dans le dossier
cd /Users/tahirou/Documents/GitHub/EEMI/performance/webflow-clone

# 2. Corriger les permissions npm (si nécessaire)
sudo chown -R $(whoami) ~/.npm

# 3. Installer les dépendances
npm install

# 4. Lancer le serveur
npm run dev
```

## 🌐 Accès

Une fois lancé, ouvrez votre navigateur sur:

**http://localhost:3000**

## 📋 Commandes Essentielles

```bash
# Développement (avec hot reload)
npm run dev

# Build de production
npm run build

# Lancer la version production
npm run start

# Vérifier le code
npm run lint
```

## 🎯 Ce que Vous Verrez

1. **Header** - Navigation avec dropdowns animés
2. **Hero** - Section principale avec effet parallax
3. **Creation Methods** - 3 cartes interactives
4. **Social Proof** - Logos en marquee infini
5. **Features** - 4 fonctionnalités
6. **Footer** - Footer complet

## 🎨 Fonctionnalités à Tester

### Interactions

- ✨ **Scroll**: Header qui se cache au scroll down
- 🎯 **Parallax**: Image hero qui bouge avec le scroll
- 🌊 **Marquee**: Logos qui défilent (hover pour pause)
- 🎭 **Cards**: Hover pour voir les overlays
- 📱 **Responsive**: Testez sur mobile/tablet

### Animations

- Fade in progressif sur le hero
- Scale in sur les cartes au scroll
- Hover effects sur tous les éléments
- Dropdown transitions

### Performance

- Images optimisées avec Next/Image
- Lazy loading automatique
- Code splitting par route
- CSS Modules scopés

## 🛠️ Développement

### Structure des Fichiers

```
src/
├── app/
│   ├── layout.tsx    # Layout principal
│   └── page.tsx      # Page d'accueil
├── components/       # Tous les composants
└── styles/          # Styles globaux
```

### Modifier un Composant

1. Ouvrir `src/components/[Composant].tsx`
2. Modifier le code
3. Le navigateur se rafraîchit automatiquement

### Modifier les Styles

1. Ouvrir `src/components/[Composant].module.css`
2. Modifier les styles
3. Voir les changements instantanément

### Ajouter des Images

1. Placer l'image dans `public/images/`
2. Utiliser dans le composant:
```tsx
<Image src="/images/mon-image.jpg" alt="Description" width={800} height={600} />
```

## 🎓 Apprendre le Code

### Points d'Apprentissage

1. **App Router Next.js** - `src/app/`
2. **React Hooks** - useState, useEffect, useRef
3. **TypeScript** - Types et interfaces
4. **CSS Modules** - Styles scopés
5. **Intersection Observer** - Animations au scroll
6. **Next/Image** - Optimisation images

### Ressources

- Documentation: Voir `README.md`
- Fonctionnalités: Voir `FEATURES.md`
- Installation: Voir `INSTALLATION.md`

## 🐛 Dépannage Rapide

### Port 3000 déjà utilisé?

```bash
PORT=3001 npm run dev
```

### Erreur de modules?

```bash
rm -rf node_modules package-lock.json
npm install
```

### Erreur TypeScript?

```bash
npm install --save-dev @types/node @types/react @types/react-dom
```

### Images ne se chargent pas?

Vérifier que les fichiers sont dans `public/images/`:
```bash
ls public/images/
```

## 📊 Performance

### Vérifier la Performance

```bash
# Build de production
npm run build

# Analyser le bundle
npm run build -- --analyze
```

### Lighthouse

1. Ouvrir Chrome DevTools (F12)
2. Aller dans "Lighthouse"
3. Cliquer "Generate report"
4. Score attendu: 95+

## 🚀 Déploiement

### Vercel (1 clic)

1. Push le code sur GitHub
2. Importer sur [vercel.com](https://vercel.com)
3. Déployer automatiquement

### Build Local

```bash
npm run build
npm run start
```

## ✅ Checklist de Vérification

Après installation, vérifier:

- [ ] `npm run dev` démarre sans erreur
- [ ] Page accessible sur http://localhost:3000
- [ ] Header avec dropdowns fonctionnels
- [ ] Animations visibles au scroll
- [ ] Images chargées
- [ ] Responsive sur mobile (DevTools)
- [ ] Pas d'erreurs dans la console

## 🎉 C'est Parti!

Vous êtes prêt à explorer le code et apprendre Next.js!

### Prochaines Étapes

1. Explorer les composants dans `src/components/`
2. Modifier les styles dans les `.module.css`
3. Tester les animations
4. Comprendre les React hooks utilisés
5. Personnaliser le contenu

---

**Bon code! 💻✨**

Pour toute question, consultez:
- README.md - Documentation complète
- FEATURES.md - Liste des fonctionnalités
- INSTALLATION.md - Guide d'installation détaillé
