# 📚 Exemples d'Extensions - Netrim

## Ajouter une section "Témoignages"

Créez `src/components/Testimonials.tsx` :

```tsx
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useRef } from "react";

const testimonials = [
  {
    name: "Marie Dubois",
    role: "CEO, TechStart",
    content:
      "Netrim a transformé notre présence en ligne. Le site est magnifique et performant !",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marie",
  },
  {
    name: "Jean Martin",
    role: "Fondateur, Design Co",
    content:
      "Une équipe professionnelle et à l'écoute. Le résultat dépasse nos attentes !",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jean",
  },
  {
    name: "Sophie Laurent",
    role: "Directrice Marketing, Shop Online",
    content:
      "Un site e-commerce moderne qui a boosté nos ventes de 200% en 3 mois !",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Ce que disent nos <span className="text-gradient">clients</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            La satisfaction de nos clients est notre priorité
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover-lift"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />

              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h3 className="font-bold">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

Puis ajoutez dans `App.tsx` :

```tsx
import { Testimonials } from "./components/Testimonials"

// Dans le JSX
<Portfolio />
<Testimonials />  {/* Nouvelle section */}
<Contact />
```

## Ajouter une section "FAQ"

Créez `src/components/FAQ.tsx` :

```tsx
import { motion, useInView } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useRef, useState } from "react";

const faqs = [
  {
    question: "Combien de temps faut-il pour créer un site web ?",
    answer:
      "Le délai varie selon la complexité du projet. Un site vitrine simple peut être réalisé en 2-3 semaines, tandis qu'un site e-commerce complexe peut prendre 6-8 semaines.",
  },
  {
    question: "Proposez-vous la maintenance après la livraison ?",
    answer:
      "Oui, nous offrons différentes formules de maintenance incluant mises à jour de sécurité, ajout de contenu, et support technique.",
  },
  {
    question: "Les sites sont-ils optimisés pour le mobile ?",
    answer:
      "Absolument ! Tous nos sites sont responsive et optimisés pour tous les appareils (mobile, tablette, desktop).",
  },
  {
    question: "Puis-je modifier le contenu moi-même après la livraison ?",
    answer:
      "Oui, nous pouvons intégrer un CMS (système de gestion de contenu) qui vous permettra de modifier facilement textes, images et pages.",
  },
];

export function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Questions <span className="text-gradient">Fréquentes</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Trouvez les réponses à vos questions
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-border rounded-xl overflow-hidden bg-card"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-accent/50 transition-colors"
              >
                <span className="font-semibold text-lg pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-primary flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-primary flex-shrink-0" />
                )}
              </button>

              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6"
                >
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## Ajouter des animations au scroll

Créez `src/hooks/useScrollAnimation.ts` :

```tsx
import { useInView } from "framer-motion";
import { useRef } from "react";

export function useScrollAnimation() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return { ref, isInView };
}
```

Utilisation :

```tsx
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function MyComponent() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      Contenu animé
    </motion.div>
  );
}
```

## Ajouter un blog

Créez une structure de blog :

```
src/
├── components/
│   └── blog/
│       ├── BlogCard.tsx
│       ├── BlogList.tsx
│       └── BlogPost.tsx
├── data/
│   └── blog-posts.ts
```

`src/data/blog-posts.ts` :

```tsx
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Les tendances web design 2024",
    excerpt: "Découvrez les dernières tendances en matière de design web...",
    content: "Contenu complet de l'article...",
    author: "Netrim Team",
    date: "2024-01-15",
    category: "Design",
    image: "https://images.unsplash.com/photo-1...",
    tags: ["design", "tendances", "web"],
  },
  // Plus d'articles...
];
```

## Ajouter Google Analytics

Dans `index.html`, ajoutez avant `</head>` :

```html
<!-- Google tag (gtag.js) -->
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

## Ajouter un chatbot

```bash
npm install @botpress/webchat
```

Puis dans `App.tsx` :

```tsx
useEffect(() => {
  const script = document.createElement("script");
  script.src = "https://cdn.botpress.cloud/webchat/v0/inject.js";
  script.async = true;
  document.body.appendChild(script);

  script.onload = () => {
    window.botpressWebChat.init({
      botId: "votre-bot-id",
      hostUrl: "https://cdn.botpress.cloud/webchat/v0",
      messagingUrl: "https://messaging.botpress.cloud",
      clientId: "votre-client-id",
    });
  };
}, []);
```

---

💡 **Astuce** : Testez toujours vos nouvelles fonctionnalités sur différents appareils et navigateurs !
