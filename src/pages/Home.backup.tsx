import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Users,
  Target,
  Code2,
  Palette,
  Search,
  TrendingUp,
  MessageSquare,
  Award,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";

export function Home() {
  const processRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      <SEO
        title="Netrim - Agence Digitale Innovante | Création de Sites Web Modernes"
        description="Nous concevons des sites web modernes, performants et sur-mesure qui transforment votre vision en réalité digitale exceptionnelle. +100 projets réalisés, 98% de clients satisfaits."
      />
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
        {/* Subtle gradient overlays - Vercel style */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(34, 211, 238, 0.15) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8 text-sm font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-primary">Agence Digitale Innovante</span>
            </motion.div>

            {/* Main heading - Vercel style: huge, bold, gradient accent */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-8 leading-[1.1] tracking-tight"
            >
              Créez votre présence{" "}
              <span className="text-gradient">digitale</span>
              <br />
              avec <span className="text-gradient">Netrim</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Nous concevons des sites web modernes, performants et sur-mesure
              qui transforment votre vision en réalité digitale exceptionnelle.
            </motion.p>

            {/* CTA Buttons - Vercel style */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <Link to="/contact">
                <Button
                  size="lg"
                  className="group text-base px-6 py-6 bg-gradient-to-r from-[#22d3ee] to-[#6366f1] hover:shadow-lg hover:shadow-primary/25 transition-all"
                >
                  Démarrer votre projet
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-6 py-6 border hover:bg-card/50"
                >
                  Voir nos réalisations
                </Button>
              </Link>
            </motion.div>

            {/* Stats - More subtle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-24 pt-12 border-t border-border/30"
            >
              {[
                { value: "100+", label: "Projets réalisés" },
                { value: "98%", label: "Clients satisfaits" },
                { value: "24/7", label: "Support disponible" },
                { value: "5+", label: "Années d'expérience" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-1.5 bg-primary rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Pourquoi choisir <span className="text-gradient">Netrim</span> ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une expertise reconnue, une approche personnalisée et des
              résultats mesurables
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Performance optimale",
                description:
                  "Sites ultra-rapides avec scores Lighthouse 90+, optimisés pour la conversion",
              },
              {
                icon: Shield,
                title: "Sécurité avancée",
                description:
                  "Protection SSL, mises à jour régulières et monitoring 24/7 de vos actifs",
              },
              {
                icon: Users,
                title: "Équipe dédiée",
                description:
                  "Designers, développeurs et consultants SEO experts à votre service",
              },
              {
                icon: Target,
                title: "ROI garanti",
                description:
                  "Stratégies data-driven pour maximiser votre retour sur investissement",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-8 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all cursor-default"
              >
                <motion.div
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <item.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre processus avec images */}
      <section
        ref={processRef}
        className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        {/* Background animated gradient */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, hsl(262.881 90% 54.6% / 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, hsl(262.881 90% 54.6% / 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, hsl(262.881 90% 54.6% / 0.1) 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        <div className="container mx-auto relative z-10">
          {/* Ligne de progression verticale qui se remplit avec le scroll */}
          <motion.div
            className="absolute left-1/2 top-[120px] -translate-x-1/2 w-1 bg-muted/30 hidden lg:block"
            style={{
              height: "calc(100% - 200px)",
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-primary via-purple-500 to-pink-500"
              style={{
                scaleY,
                originY: 0,
              }}
            />
            {/* Glow effect sur la ligne */}
            <motion.div
              className="absolute inset-0 blur-md bg-gradient-to-b from-primary via-purple-500 to-pink-500"
              style={{
                scaleY,
                originY: 0,
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Notre <span className="text-gradient">processus</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Une méthodologie éprouvée en 4 étapes pour transformer vos idées
              en succès digital
            </p>
          </motion.div>

          <div className="space-y-32">
            {[
              {
                step: "01",
                title: "Découverte & Stratégie",
                description:
                  "Nous analysons vos objectifs, votre audience cible et vos concurrents pour définir une stratégie digitale sur-mesure. Ateliers collaboratifs, wireframes et roadmap détaillée.",
                image:
                  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=80",
                reverse: false,
              },
              {
                step: "02",
                title: "Design & Prototypage",
                description:
                  "Nos designers créent des interfaces modernes et intuitives. Maquettes haute-fidélité, prototypes interactifs et design system complet pour une expérience utilisateur exceptionnelle.",
                image:
                  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop&q=80",
                reverse: true,
              },
              {
                step: "03",
                title: "Développement & Optimisation",
                description:
                  "Développement avec les dernières technologies (React, Next.js, TypeScript). Code propre, performant et scalable. Optimisation SEO technique dès la conception pour un référencement optimal.",
                image:
                  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop&q=80",
                reverse: false,
              },
              {
                step: "04",
                title: "Lancement & Croissance",
                description:
                  "Mise en ligne sécurisée, formation de votre équipe et accompagnement continu. Analytics, A/B testing et optimisations régulières pour maximiser vos conversions.",
                image:
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
                reverse: true,
              },
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${
                  process.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
                } gap-12 items-center relative`}
              >
                {/* Ligne de connexion entre les étapes */}
                {index < 3 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="absolute left-1/2 -bottom-32 w-0.5 h-32 bg-gradient-to-b from-primary to-transparent hidden lg:block"
                    style={{ originY: 0 }}
                  />
                )}

                {/* Contenu texte avec parallax */}
                <motion.div
                  className="flex-1"
                  style={{
                    y: 0,
                  }}
                  whileInView={{
                    y: [-20, 0],
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  {/* Numéro avec gradient animé violet */}
                  <motion.div
                    className="relative inline-block mb-6"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      type: "spring",
                      stiffness: 200,
                    }}
                  >
                    <motion.div
                      className="text-8xl md:text-9xl font-bold bg-gradient-to-br from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{
                        backgroundSize: "200% 200%",
                      }}
                    >
                      {process.step}
                    </motion.div>
                  </motion.div>

                  <motion.h3
                    className="text-3xl md:text-4xl font-bold mb-4"
                    initial={{ opacity: 0, x: process.reverse ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    {process.title}
                  </motion.h3>

                  <motion.p
                    className="text-lg text-muted-foreground leading-relaxed"
                    initial={{ opacity: 0, x: process.reverse ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    {process.description}
                  </motion.p>
                </motion.div>

                {/* Image avec parallax et effets 3D */}
                <motion.div
                  className="flex-1 w-full"
                  style={{ y: 0 }}
                  whileInView={{ y: [20, 0] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <motion.div
                    className="relative rounded-2xl overflow-hidden shadow-2xl"
                    initial={{
                      scale: 0.9,
                      rotateY: process.reverse ? -15 : 15,
                    }}
                    whileInView={{ scale: 1, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{
                      scale: 1.05,
                      rotateY: process.reverse ? 5 : -5,
                      transition: { duration: 0.3 },
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                      perspective: 1000,
                    }}
                  >
                    {/* Border gradient animé */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      animate={{
                        background: [
                          "linear-gradient(45deg, hsl(262.881 90% 54.6%) 0%, transparent 50%, hsl(262.881 90% 54.6%) 100%)",
                          "linear-gradient(225deg, hsl(262.881 90% 54.6%) 0%, transparent 50%, hsl(262.881 90% 54.6%) 100%)",
                          "linear-gradient(45deg, hsl(262.881 90% 54.6%) 0%, transparent 50%, hsl(262.881 90% 54.6%) 100%)",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{ padding: "2px" }}
                    />

                    <div
                      className="relative rounded-2xl overflow-hidden"
                      style={{ transform: "translateZ(20px)" }}
                    >
                      <motion.img
                        src={process.image}
                        alt={process.title}
                        className="w-full h-[400px] object-cover"
                        loading="lazy"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

                      {/* Overlay avec numéro en grand */}
                      <motion.div
                        className="absolute bottom-6 right-6 text-6xl font-bold text-white/10"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {process.step}
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Technologies <span className="text-gradient">de pointe</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Nous utilisons les meilleurs outils pour créer des expériences
              digitales modernes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Code2,
                title: "React & Next.js",
                description:
                  "Frameworks modernes pour applications web rapides et SEO-friendly",
                tags: ["React 19", "Next.js 15", "TypeScript"],
              },
              {
                icon: Palette,
                title: "Design Systems",
                description:
                  "Interfaces cohérentes avec Tailwind CSS et composants réutilisables",
                tags: ["Tailwind", "Shadcn UI", "Framer"],
              },
              {
                icon: Search,
                title: "SEO Technique",
                description:
                  "Optimisation avancée pour dominer les résultats de recherche",
                tags: ["Core Web Vitals", "Schema.org", "Sitemap"],
              },
              {
                icon: TrendingUp,
                title: "Analytics & Performance",
                description:
                  "Monitoring en temps réel et optimisations data-driven",
                tags: ["GA4", "Lighthouse", "Hotjar"],
              },
              {
                icon: MessageSquare,
                title: "CMS Headless",
                description:
                  "Gestion de contenu flexible avec Contentful ou Strapi",
                tags: ["Contentful", "Strapi", "Sanity"],
              },
              {
                icon: Award,
                title: "E-commerce",
                description:
                  "Solutions de vente en ligne performantes et sécurisées",
                tags: ["Shopify", "WooCommerce", "Stripe"],
              },
            ].map((tech, index) => (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{
                  y: -12,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  transition: { duration: 0.3 },
                }}
                className="p-6 rounded-2xl bg-background border border-border hover:border-primary/30 transition-colors"
              >
                <motion.div
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4"
                  whileHover={{
                    rotate: 360,
                    scale: 1.2,
                    transition: { duration: 0.6, type: "spring" },
                  }}
                >
                  <tech.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{tech.title}</h3>
                <p className="text-muted-foreground mb-4">{tech.description}</p>
                <div className="flex flex-wrap gap-2">
                  {tech.tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ce que disent nos <span className="text-gradient">clients</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez les témoignages de startups et entreprises qui nous font
              confiance
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sophie Martin",
                role: "CEO @ TechStart",
                avatar:
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80",
                content:
                  "Netrim a transformé notre présence en ligne. Notre trafic a augmenté de 300% en 6 mois et notre taux de conversion a doublé. Une équipe exceptionnelle !",
                rating: 5,
              },
              {
                name: "Marc Dubois",
                role: "Founder @ GreenTech",
                avatar:
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80",
                content:
                  "Professionnalisme, réactivité et expertise technique au rendez-vous. Notre e-commerce est maintenant ultra-performant et le ROI a dépassé nos attentes.",
                rating: 5,
              },
              {
                name: "Julie Leroy",
                role: "Marketing Director @ InnoHub",
                avatar:
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80",
                content:
                  "La meilleure décision que nous ayons prise. Design moderne, code propre et SEO impeccable. Nous sommes enfin visible sur Google !",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-background border border-border"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Sparkles
                      key={i}
                      className="w-4 h-4 text-primary fill-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  "{testimonial.content}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-background to-accent/10 relative overflow-hidden">
        {/* Animated background orbs */}
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Prêt à lancer votre projet ?
            </motion.h2>
            <motion.p
              className="text-xl text-muted-foreground mb-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Discutons de vos objectifs et créons ensemble quelque chose
              d'exceptionnel
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="text-lg px-8 py-6 relative group overflow-hidden"
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-primary"
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{ opacity: 0.3 }}
                    />
                    <span className="relative z-10">
                      Planifier un appel gratuit
                    </span>
                    <motion.span
                      className="relative z-10"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="ml-2 w-5 h-5 inline" />
                    </motion.span>
                  </Button>
                </motion.div>
              </Link>
              <Link to="/portfolio">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-8 py-6 border-2 hover:border-primary/50"
                  >
                    Voir nos cas d'études
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
