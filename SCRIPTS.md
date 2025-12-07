# 🚀 Scripts Utiles - Netrim

## Commandes de développement

```bash
# Démarrer le serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build de production
npm run preview

# Linter le code
npm run lint
```

## Commandes Git

```bash
# Initialiser le repo Git (si pas encore fait)
git init

# Ajouter tous les fichiers
git add .

# Commit initial
git commit -m "Initial commit - Site Netrim"

# Ajouter un remote (remplacez par votre URL)
git remote add origin https://github.com/votre-compte/netrim.git

# Push vers GitHub
git push -u origin main
```

## Déploiement rapide

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Déployer en production
vercel --prod
```

### Netlify

```bash
# Installer Netlify CLI
npm i -g netlify-cli

# Se connecter
netlify login

# Déployer
netlify deploy

# Déployer en production
netlify deploy --prod
```

### GitHub Pages

```bash
# Installer gh-pages
npm install -D gh-pages

# Ajouter dans package.json :
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}

# Déployer
npm run deploy
```

## Maintenance

```bash
# Mettre à jour les dépendances
npm update

# Vérifier les dépendances obsolètes
npm outdated

# Mettre à jour toutes les dépendances (attention !)
npx npm-check-updates -u
npm install

# Nettoyer les modules
rm -rf node_modules package-lock.json
npm install
```

## Optimisation

```bash
# Analyser la taille du bundle
npm install -D vite-plugin-bundle-analyzer

# Ajouter dans vite.config.ts :
import { visualizer } from 'rollup-plugin-visualizer'
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
})
```

## Tests (à ajouter)

```bash
# Installer Vitest
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Ajouter script dans package.json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

## Formatage du code

```bash
# Installer Prettier
npm install -D prettier

# Créer .prettierrc
{
  "semi": false,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5"
}

# Formater le code
npx prettier --write "src/**/*.{ts,tsx,css}"
```

## Variables d'environnement

Créer un fichier `.env.local` :

```bash
# .env.local
VITE_API_URL=https://api.exemple.com
VITE_CONTACT_EMAIL=contact@netrim.fr
```

Utiliser dans le code :
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## Docker (optionnel)

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

```bash
# Build l'image
docker build -t netrim .

# Run le container
docker run -p 3000:3000 netrim
```

## Checklist avant déploiement

- [ ] Tester sur différents navigateurs (Chrome, Firefox, Safari)
- [ ] Tester sur mobile et tablette
- [ ] Vérifier les performances (Lighthouse)
- [ ] Optimiser les images
- [ ] Tester le mode dark/light
- [ ] Vérifier le SEO (meta tags, sitemap)
- [ ] Tester le formulaire de contact
- [ ] Vérifier les liens
- [ ] Build et tester le preview
- [ ] Configurer les analytics (Google Analytics, etc.)

## Monitoring (post-déploiement)

```bash
# Google Analytics
# Ajouter dans index.html

# Sentry pour les erreurs
npm install @sentry/react

# Plausible Analytics (alternative privacy-friendly)
# Ajouter le script dans index.html
```

---

💡 **Astuce** : Sauvegardez ce fichier et utilisez-le comme référence pour les opérations courantes !
