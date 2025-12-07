# 🐛 Guide de Débogage - Netrim

## Problèmes Courants et Solutions

### ❌ Le site ne démarre pas

**Symptôme** : Erreur au `npm run dev`

**Solutions** :

```bash
# 1. Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install

# 2. Vérifier la version de Node.js (minimum 18.x)
node --version

# 3. Clear le cache de Vite
npm run dev -- --force

# 4. Vérifier qu'aucun autre processus n'utilise le port 5173
lsof -ti:5173 | xargs kill -9
```

### ❌ Les styles Tailwind ne s'appliquent pas

**Causes possibles** :

- Configuration Tailwind incorrecte
- Fichier CSS non importé
- Purge trop agressive

**Solutions** :

```bash
# 1. Vérifier tailwind.config.js
# content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]

# 2. Vérifier que index.css est importé dans main.tsx

# 3. Rebuild
npm run build

# 4. Vérifier la configuration PostCSS
cat postcss.config.js
```

### ❌ Les animations ne fonctionnent pas

**Vérifications** :

```bash
# 1. Vérifier l'installation de Framer Motion
npm list framer-motion

# 2. Réinstaller si nécessaire
npm install framer-motion

# 3. Vérifier les imports
# import { motion } from "framer-motion"
```

### ❌ Le toggle dark/light ne fonctionne pas

**Checklist** :

- [ ] ThemeProvider enveloppe l'application
- [ ] localStorage est accessible
- [ ] Classes CSS dark: sont définies
- [ ] La classe "dark" est ajoutée à <html>

**Debug** :

```typescript
// Ajouter dans ThemeToggle.tsx
console.log("Current theme:", theme);
console.log("HTML classes:", document.documentElement.classList);
```

### ❌ Les logos ne s'affichent pas

**Vérifications** :

```bash
# 1. Vérifier que les logos existent
ls public/logo-*.png

# 2. Vérifier les chemins dans le code
# <img src="/logo-black.png" ... />

# 3. Redémarrer le serveur
# Ctrl+C puis npm run dev
```

### ❌ Erreurs TypeScript

**Solutions** :

```bash
# 1. Vérifier la configuration
cat tsconfig.json

# 2. Nettoyer et rebuild
npm run build

# 3. Vérifier les types manquants
npm install --save-dev @types/node @types/react @types/react-dom

# 4. Redémarrer VS Code
# Cmd+Shift+P > "Reload Window"
```

### ❌ Le formulaire de contact ne fonctionne pas

**Debug** :

```typescript
// Dans Contact.tsx
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  console.log("Form data:", formData); // Ajouter cette ligne
  // ... reste du code
};
```

**Pour connecter à un service** :

```bash
# Option 1 : EmailJS
npm install @emailjs/browser

# Option 2 : Formspree (gratuit)
# Modifier l'action du formulaire

# Option 3 : API backend personnalisée
# Créer un endpoint /api/contact
```

### ❌ Build en production échoue

**Solutions** :

```bash
# 1. Vérifier les erreurs TypeScript
npm run build 2>&1 | tee build-errors.log

# 2. Vérifier la taille des bundles
npm run build -- --debug

# 3. Analyser le bundle
npm install -D rollup-plugin-visualizer
# Ajouter dans vite.config.ts
```

### ❌ Performance lente

**Optimisations** :

```typescript
// 1. Lazy loading des composants
const Portfolio = lazy(() => import("./components/Portfolio"));

// 2. Mémorisation des composants lourds
const MemoizedComponent = memo(Component);

// 3. Optimiser les images
// Utiliser WebP au lieu de PNG
// Ajouter loading="lazy" aux images

// 4. Réduire les animations sur mobile
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
```

### ❌ Erreurs de dépendances

**Solutions** :

```bash
# 1. Vérifier les versions incompatibles
npm list

# 2. Forcer la résolution
npm install --legacy-peer-deps

# 3. Mettre à jour les dépendances
npm update

# 4. Audit de sécurité
npm audit fix
```

## 🔍 Outils de Débogage

### Console du navigateur

```javascript
// Afficher toutes les variables CSS
Array.from(document.styleSheets)
  .flatMap((sheet) => Array.from(sheet.cssRules))
  .filter((rule) => rule.selectorText === ":root");

// Vérifier le thème
localStorage.getItem("netrim-ui-theme");

// Vérifier les erreurs React
console.log(window.__REACT_DEVTOOLS_GLOBAL_HOOK__);
```

### VS Code

```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

### React DevTools

```bash
# Installer l'extension Chrome/Firefox
# https://react.dev/learn/react-developer-tools

# Inspecter les composants
# Inspecter les props et state
# Profiler les performances
```

### Network Tab

- Vérifier les requêtes échouées
- Analyser les temps de chargement
- Inspecter les headers

### Lighthouse

```bash
# Dans Chrome DevTools
# 1. Ouvrir DevTools (F12)
# 2. Onglet "Lighthouse"
# 3. Generate report

# Objectifs :
# Performance: > 90
# Accessibility: > 90
# Best Practices: 100
# SEO: > 90
```

## 📊 Monitoring en Production

### Sentry (erreurs)

```bash
npm install @sentry/react

# Dans main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "votre-dsn",
  environment: import.meta.env.MODE,
});
```

### Google Analytics

```html
<!-- Dans index.html -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "G-XXXXXXXXXX");
</script>
```

### Plausible (alternative privacy-friendly)

```html
<script
  defer
  data-domain="yourdomain.com"
  src="https://plausible.io/js/script.js"
></script>
```

## 🧪 Tests

### Tests unitaires avec Vitest

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom

# vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
```

### Tests E2E avec Playwright

```bash
npm install -D @playwright/test

# playwright.config.ts
export default {
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:5173',
  },
}
```

## 📝 Logs Utiles

```typescript
// Mode debug
if (import.meta.env.DEV) {
  console.log("Environment:", import.meta.env.MODE);
  console.log("Current route:", window.location.pathname);
  console.log("Theme:", localStorage.getItem("netrim-ui-theme"));
}

// Performance monitoring
console.time("Component render");
// ... code
console.timeEnd("Component render");
```

## 🆘 Besoin d'aide ?

1. **Documentation officielle**

   - [React](https://react.dev)
   - [Vite](https://vitejs.dev)
   - [Tailwind CSS](https://tailwindcss.com)
   - [Framer Motion](https://www.framer.com/motion)

2. **Communautés**

   - Stack Overflow
   - Reddit r/reactjs
   - Discord React
   - GitHub Issues

3. **Vérifier les issues connues**
   ```bash
   # Vérifier les issues GitHub des dépendances
   npm list | grep framer-motion
   # Chercher sur GitHub : "framer-motion issues"
   ```

---

💡 **Conseil** : Toujours vérifier la console du navigateur en premier !
