# 🎨 Guide de Personnalisation - Netrim

Ce guide vous aidera à personnaliser le site Netrim selon vos besoins.

## 🎨 Modifier les couleurs

Les couleurs sont définies dans `src/index.css` avec des variables CSS. Vous pouvez modifier la palette de couleurs en changeant les valeurs OKLCH :

```css
:root {
  /* Couleurs principales */
  --primary: 262.881 100% 54.6%;
  --accent: 251.813 100% 80.9%;
  /* ... autres couleurs */
}
```

## 🖼️ Changer les logos

Remplacez les fichiers dans le dossier `public/` :
- `logo-black.png` - Logo pour le mode clair
- `logo-white.png` - Logo pour le mode sombre

Formats recommandés : PNG avec fond transparent, hauteur ~200px

## 📝 Modifier le contenu

### Section Hero (`src/components/Hero.tsx`)
- Titre principal et slogan
- Statistiques affichées
- Textes des boutons CTA

### Section Services (`src/components/Services.tsx`)
```typescript
const services = [
  {
    icon: Palette,
    title: "Votre service",
    description: "Description de votre service",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  // Ajoutez plus de services...
]
```

### Section Portfolio (`src/components/Portfolio.tsx`)
```typescript
const projects = [
  {
    title: "Nom du projet",
    category: "Catégorie",
    description: "Description du projet",
    tags: ["React", "Tailwind"],
    gradient: "from-purple-500 to-pink-500",
  },
  // Ajoutez plus de projets...
]
```

### Section Contact (`src/components/Contact.tsx`)
Modifiez les informations de contact :
```typescript
const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "votre-email@exemple.fr",
    href: "mailto:votre-email@exemple.fr",
  },
  // ... autres infos
]
```

## 🌐 Modifier les meta tags SEO

Dans `index.html`, mettez à jour :
- Title
- Description
- Keywords
- Open Graph tags

## 🎭 Personnaliser les animations

### Ajuster la vitesse des animations
Dans `tailwind.config.js`, modifiez les durées :
```javascript
keyframes: {
  "fade-in": {
    from: { opacity: "0", transform: "translateY(20px)" },
    to: { opacity: "1", transform: "translateY(0)" },
  },
}
```

### Désactiver les animations
Supprimez ou commentez les composants `motion.div` de Framer Motion et remplacez-les par des `div` standard.

## 📱 Ajouter des liens sociaux

Dans `src/components/Footer.tsx`, modifiez :
```typescript
const socialLinks = [
  { icon: Github, href: "https://github.com/votre-compte", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/votre-profil", label: "LinkedIn" },
  // Ajoutez d'autres réseaux...
]
```

## 🔧 Configuration du formulaire de contact

Pour connecter le formulaire à un service d'envoi d'emails :

### Option 1 : EmailJS
```bash
npm install @emailjs/browser
```

### Option 2 : Formspree
Ajoutez l'action au formulaire :
```html
<form action="https://formspree.io/f/votre-id">
```

### Option 3 : API backend personnalisée
Modifiez la fonction `handleSubmit` dans `Contact.tsx`

## 🚀 Optimisation des performances

1. **Lazy loading des images**
   ```typescript
   <img loading="lazy" src="..." alt="..." />
   ```

2. **Code splitting**
   ```typescript
   const Portfolio = lazy(() => import('./components/Portfolio'))
   ```

3. **Compression des images**
   Utilisez des outils comme TinyPNG pour optimiser les images

## 📦 Build et déploiement

```bash
# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

### Déploiement sur Vercel
```bash
npm install -g vercel
vercel
```

### Déploiement sur Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🎯 Bonnes pratiques

1. **Gardez les composants petits et réutilisables**
2. **Utilisez TypeScript pour la sécurité des types**
3. **Testez sur différents navigateurs et appareils**
4. **Optimisez les images avant de les ajouter**
5. **Maintenez les dépendances à jour**

## 🆘 Problèmes courants

### Les animations ne fonctionnent pas
- Vérifiez que `framer-motion` est installé
- Assurez-vous que `tailwindcss-animate` est dans les plugins

### Les couleurs ne s'affichent pas correctement
- Vérifiez la configuration Tailwind dans `tailwind.config.js`
- Assurez-vous que les variables CSS sont bien définies

### Le mode dark ne fonctionne pas
- Vérifiez le `ThemeProvider` dans `App.tsx`
- Assurez-vous que la classe `dark` est appliquée à `<html>`

## 📞 Support

Pour toute question ou problème, consultez la documentation des technologies utilisées :
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Shadcn UI](https://ui.shadcn.com)

---

Bonne personnalisation ! 🎉
