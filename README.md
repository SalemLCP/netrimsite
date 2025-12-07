# 🌐 Netrim - Agence Digitale Innovante

Site web moderne et performant pour **Netrim**, une agence digitale spécialisée dans la création de sites internet haut de gamme.

## ✨ Fonctionnalités

- 🎨 **Design moderne** avec animations fluides et élégantes
- 🌓 **Mode dark/light** avec toggle interactif et persistance
- 📱 **Responsive design** - parfaitement adapté à tous les écrans
- ⚡ **Performance optimale** avec React 19, Vite et code splitting
- 🎭 **Animations** créées avec Framer Motion
- 🎨 **Palette de couleurs sober** (blanc/gris/noir) avec accents bleus OKLCH
- 🧩 **Composants UI** avec Shadcn UI et Tailwind CSS
- 🔄 **Navigation multi-page** avec React Router
- 🎯 **Header intelligent** qui se cache/montre au scroll avec effet tiroir smooth
- 🚀 **SEO avancé** avec meta tags dynamiques, structured data JSON-LD et sitemap
- ⚡ **Lazy loading** et code splitting pour performances optimales
- 🔍 **Optimisé pour les moteurs de recherche** avec sitemap.xml et robots.txt

## 🚀 Technologies utilisées

- **React 19** + **TypeScript** - Framework JavaScript avec typage statique
- **Vite 7** - Build tool ultra-rapide avec HMR optimisé
- **Tailwind CSS v3** - Framework CSS utility-first avec OKLCH
- **Shadcn UI** + **Radix UI** - Composants accessibles et réutilisables
- **Framer Motion** - Bibliothèque d'animations performantes
- **React Router DOM** - Navigation multi-page côté client
- **React Helmet Async** - Gestion des meta tags SEO
- **Geist Sans** - Police moderne avec letter-spacing optimisé (-3%)
- **Lucide React** - Icônes modernes et légères

## 🎨 Palette de couleurs

Le site utilise une palette sobre (blanc/gris/noir) avec accents bleus en format OKLCH :

- `oklch(97% 0.014 254.604)` - Bleu très clair
- `oklch(93.2% 0.032 255.585)` - Bleu clair
- `oklch(88.2% 0.059 254.128)` - Bleu doux
- `oklch(80.9% 0.105 251.813)` - Bleu moyen-clair
- `oklch(70.7% 0.165 254.624)` - Bleu moyen
- `oklch(62.3% 0.214 259.815)` - Bleu vif
- `oklch(54.6% 0.245 262.881)` - Bleu primaire
- `oklch(48.8% 0.243 264.376)` - Bleu saturé
- `oklch(42.4% 0.199 265.638)` - Bleu foncé
- `oklch(37.9% 0.146 265.522)` - Bleu très foncé
- `oklch(28.2% 0.091 267.935)` - Bleu profond

## 📦 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build

# Prévisualiser le build
npm run preview
```

## 🏗️ Structure du projet

```
netrim/
├── public/
│   ├── logo-black.png    # Logo pour le mode light
│   └── logo-white.png    # Logo pour le mode dark
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── button.tsx
│   │   ├── AnimatedBackground.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Services.tsx
│   │   ├── theme-provider.tsx
│   │   └── theme-toggle.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎯 Sections du site

1. **Hero** - Section d'accueil avec animation et CTA
2. **Services** - Présentation des services avec cartes animées
3. **Portfolio** - Galerie de projets réalisés
4. **Contact** - Formulaire de contact et informations
5. **Footer** - Liens et informations de l'agence

## 🌐 Déploiement

Le site peut être déployé sur n'importe quelle plateforme supportant les sites statiques :

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## 📄 Licence

Tous droits réservés © 2025 Netrim

---

Créé avec ❤️ par Netrim

      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },

},
])

````

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
````
