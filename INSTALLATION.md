# Guide d'Installation - Webflow Clone Next.js

## Étapes d'Installation

### 1. Naviguer dans le dossier du projet

```bash
cd /Users/tahirou/Documents/GitHub/EEMI/performance/webflow-clone
```

### 2. Installer les dépendances

Si vous rencontrez des erreurs de permissions npm, exécutez d'abord:

```bash
sudo chown -R $(whoami) ~/.npm
```

Puis installez les dépendances:

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## Commandes Disponibles

```bash
# Développement
npm run dev        # Démarre le serveur de développement sur port 3000

# Production
npm run build      # Crée un build optimisé pour la production
npm run start      # Démarre le serveur de production

# Qualité du code
npm run lint       # Vérifie le code avec ESLint
```

## Structure des Fichiers

```
webflow-clone/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Layout racine avec metadata
│   │   └── page.tsx         # Page d'accueil
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Header.module.css
│   │   ├── Hero.tsx
│   │   ├── Hero.module.css
│   │   ├── CreationMethods.tsx
│   │   ├── CreationMethods.module.css
│   │   ├── SocialProof.tsx
│   │   ├── SocialProof.module.css
│   │   ├── Features.tsx
│   │   ├── Features.module.css
│   │   ├── Footer.tsx
│   │   └── Footer.module.css
│   └── styles/
│       └── globals.css
├── public/
│   └── images/              # Tous les assets SVG et images
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Dépendances

Le projet utilise:
- **next**: ^14.2.0
- **react**: ^18.3.0
- **react-dom**: ^18.3.0
- **typescript**: ^5.4.0

## Variables d'Environnement

Aucune variable d'environnement n'est requise pour ce projet.

## Résolution de Problèmes

### Erreur: Module not found

Si vous voyez des erreurs de modules manquants:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Erreur: Port 3000 déjà utilisé

Si le port 3000 est occupé:

```bash
# Utiliser un autre port
PORT=3001 npm run dev
```

### Erreur de permissions npm

```bash
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /Users/tahirou/Documents/GitHub/EEMI/performance/webflow-clone
```

### Problèmes de TypeScript

Si TypeScript ne trouve pas les types:

```bash
npm install --save-dev @types/node @types/react @types/react-dom
```

## Vérification de l'Installation

Après l'installation, vérifiez que tout fonctionne:

```bash
# Vérifier les dépendances
npm list --depth=0

# Vérifier TypeScript
npx tsc --noEmit

# Lancer le build
npm run build
```

## Performance

Une fois lancé, le site devrait:
- Se charger en < 2 secondes
- Avoir un score Lighthouse > 90
- Fonctionner sur tous les navigateurs modernes

## Support

Pour les problèmes techniques:
1. Vérifiez que Node.js >= 18 est installé: `node --version`
2. Vérifiez que npm fonctionne: `npm --version`
3. Nettoyez le cache: `npm cache clean --force`
4. Réinstallez: `rm -rf node_modules && npm install`

## Développement

### Hot Reload

Le serveur de développement inclut le hot reload automatique. Modifiez n'importe quel fichier et les changements apparaîtront instantanément.

### TypeScript

Le projet utilise TypeScript strict mode. Tous les composants sont typés.

### CSS Modules

Chaque composant a son propre CSS Module pour éviter les conflits de styles.

### Next/Image

Toutes les images utilisent le composant Next/Image pour l'optimisation automatique.

---

**Bon développement! 🚀**
