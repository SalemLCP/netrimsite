import { motion } from "framer-motion";
import { useState, useEffect, useMemo, useCallback } from "react";
import {
  ArrowRight,
  Sparkles,
  Globe,
  ShoppingCart,
  Target,
  RefreshCw,
  Code2,
  Palette,
  Rocket,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { GlobeSection } from "../components/GlobeSection";
import { VercelGrid as Grid } from "../components/VercelGrid";
import { BorderBeam } from "../components/BorderBeam";
import { InteractiveHoverButton } from "../components/InteractiveHoverButton";
import { AuroraText } from "../components/AuroraText";
import { FeatureCard } from "../components/FeatureCard";

export function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>("Next.js");
  const [currentReview, setCurrentReview] = useState(0);
  const [showAfter, setShowAfter] = useState(false);
  const [focusedProduct, setFocusedProduct] = useState(0); // 0, 1, or 2
  const [typedText, setTypedText] = useState("");
  const [techCycleDelay, setTechCycleDelay] = useState(2000);

  const techStack = [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind",
    "Shopify",
    "WordPress",
  ];

  const reviews = [
    "Équipe ultra-réactive et professionnelle. Notre nouveau site dépasse toutes nos attentes en termes de design et de performance.",
    "Un accompagnement de qualité du début à la fin. Le site est rapide, moderne et nos conversions ont augmenté de 40%.",
    "Travail impeccable et respect des délais. Nous recommandons vivement leurs services pour tout projet web ambitieux.",
    "Excellence technique et créativité au rendez-vous. Notre boutique en ligne est maintenant un véritable atout commercial.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  // Auto-cycle through tech stack with dynamic delay
  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedTech((current) => {
        const currentIndex = techStack.findIndex((tech) => tech === current);
        const nextIndex = (currentIndex + 1) % techStack.length;
        return techStack[nextIndex];
      });
    }, techCycleDelay);

    return () => clearInterval(interval);
  }, [techStack, techCycleDelay]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowAfter((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFocusedProduct((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const text = "Optimisation";
    let timeoutId: ReturnType<typeof setTimeout>;

    const typeText = () => {
      let index = 0;
      const typingInterval = setInterval(() => {
        if (index <= text.length) {
          setTypedText(text.slice(0, index));
          index++;
        } else {
          clearInterval(typingInterval);
          // Wait 2 seconds, then clear and restart immediately
          timeoutId = setTimeout(() => {
            setTypedText("");
            // Restart immediately after clearing
            setTimeout(typeText, 0);
          }, 2000);
        }
      }, 150);
    };

    typeText();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <SEO
        title="Netrim - Sites Web Ultra-Rapides | Agence Digitale Moderne"
        description="Créez votre présence digitale avec des sites web performants, optimisés pour la conversion. Sites vitrines, e-commerce et landing pages de classe mondiale."
      />

      {/* Hero Section */}
      <section className="relative h-screen min-h-screen flex items-center justify-center overflow-hidden pt-grid-2 pb-grid px-4">
        <div className="container-grid relative z-10">
          <div className="grid lg:grid-cols-2 gap-grid items-center">
            {/* Left column - Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="pt-0"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-[linear-gradient(110deg,hsl(var(--primary)/0.05),45%,hsl(var(--primary)/0.15),55%,hsl(var(--primary)/0.05))] bg-[length:200%_100%] animate-shine mb-grid-0.5 relative top-[2px]">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-label-13 text-primary">
                  N°1 dans la création de sites internet
                </span>
              </div>

              {/* Main headline */}
              <h1 className="text-[50px] leading-[1.1] font-bold mb-grid-0.5 tracking-tight">
                Des sites web{" "}
                <span className="text-gradient">ultra-rapides</span>
                <br />
                qui convertissent
              </h1>

              {/* Subtitle */}
              <p className="text-copy-20 text-muted-foreground mb-grid-0.5 max-w-3xl">
                Créez votre présence digitale avec des sites vitrines,
                e-commerce et landing pages optimisés pour la vitesse, le SEO et
                la conversion.
              </p>

              {/* CTA Buttons */}
              <div
                className="flex flex-col sm:flex-row gap-4 mb-3"
                id="cta-buttons"
              >
                <Link to="/contact">
                  <button className="group relative overflow-hidden rounded-xl px-6 shadow-[0_1000px_0_0_hsl(var(--primary))_inset] transition-colors duration-200 text-button-14 h-[52px] min-w-[150px] flex items-center justify-center">
                    <span>
                      <span className="spark mask-gradient animate-flip before:animate-kitrotate absolute inset-0 h-[100%] w-[100%] overflow-hidden rounded-xl [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
                    </span>
                    <span className="backdrop absolute inset-[1px] rounded-[11px] bg-gradient-to-r from-[#3b82f6] via-[#6366f1] to-[#a855f7] transition-opacity duration-200 group-hover:opacity-90" />
                    <span className="z-10 font-medium text-white">
                      Commencer
                    </span>
                  </button>
                </Link>
                <Link to="/portfolio">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-button-14 px-6 py-6 border hover:bg-card/50"
                  >
                    Voir nos réalisations
                  </Button>
                </Link>
              </div>

              {/* Reviews */}
              <div className="pt-3 border-t border-border/30">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                  Ils nous font déjà confiance
                </p>

                {/* Ratings */}
                <div className="flex gap-6 items-center mb-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-baseline gap-1 relative">
                      <span className="text-2xl font-bold animate-shine bg-[linear-gradient(110deg,#737373,45%,#d4d4d8,55%,#737373)] dark:bg-[linear-gradient(110deg,#a1a1aa,45%,#fafafa,55%,#a1a1aa)] bg-[length:200%_100%] bg-clip-text text-transparent">
                        10
                      </span>
                      <span className="text-sm text-muted-foreground">/10</span>
                      {/* Underline for active review */}
                      {currentReview === i - 1 && (
                        <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#22d3ee] to-[#6366f1]" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Review text with fade animation */}
                <div className="relative h-16 mb-3 overflow-hidden">
                  {reviews.map((review, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        index === currentReview ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <p className="text-sm text-muted-foreground leading-relaxed italic">
                        "{review}"
                      </p>
                    </div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#22d3ee] to-[#6366f1] transition-all duration-[5000ms] ease-linear"
                    style={{
                      width: `${((currentReview + 1) / reviews.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Right column - Floating cards */}
            <div className="relative h-[600px] hidden lg:flex items-center justify-center pt-0 overflow-hidden">
              {/* Merged browser mockup + performance card */}
              <div
                className="absolute top-1/2 -translate-y-1/2 right-0 w-[500px] max-w-full rounded-xl border border-border bg-card overflow-hidden"
                style={{
                  boxShadow:
                    "0 25px 80px -20px rgba(0, 0, 0, 0.05), 0 15px 50px -15px rgba(0, 0, 0, 0.03), 0 5px 20px -10px rgba(0, 0, 0, 0.02)",
                }}
              >
                {/* Browser chrome */}
                <div className="h-8 bg-muted/50 border-b border-border flex items-center px-3 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                </div>
                {/* Content - Simplified website mockup */}
                <div className="p-12 bg-background">
                  {/* Mini navigation */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/60" />
                      <div className="flex gap-4">
                        <div className="h-2 w-12 bg-muted-foreground/20 rounded" />
                        <div className="h-2 w-12 bg-muted-foreground/20 rounded" />
                        <div className="h-2 w-12 bg-muted-foreground/20 rounded" />
                      </div>
                    </div>
                    <div className="h-2 w-16 bg-muted-foreground/20 rounded" />
                  </div>

                  {/* Hero section mockup */}
                  <div className="mb-8">
                    <div className="h-4 w-3/4 bg-muted-foreground/30 rounded mb-3" />
                    <div className="h-3 w-1/2 bg-muted-foreground/15 rounded mb-4" />
                    <div className="flex gap-2">
                      <div className="h-8 w-24 bg-gradient-to-r from-primary to-primary/60 rounded-lg" />
                      <div className="h-8 w-24 bg-muted-foreground/10 rounded-lg" />
                    </div>
                  </div>

                  {/* Animated cards grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div
                      className="h-20 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 animate-pulse"
                      style={{ animationDelay: "0s", animationDuration: "2s" }}
                    />
                    <div
                      className="h-20 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 animate-pulse"
                      style={{
                        animationDelay: "0.3s",
                        animationDuration: "2s",
                      }}
                    />
                    <div
                      className="h-20 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 animate-pulse"
                      style={{
                        animationDelay: "0.6s",
                        animationDuration: "2s",
                      }}
                    />
                  </div>
                </div>

                {/* Performance section - integrated at bottom */}
                <div className="p-10 bg-gradient-to-br from-card to-muted/20 border-t border-border">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                    Performance
                  </div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <div className="text-3xl font-bold text-gradient">100</div>
                    <div className="text-sm text-muted-foreground">/100</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Lighthouse</span>
                      <span className="text-primary">Excellent</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-[#22d3ee] to-[#6366f1] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Small project cards */}
              <div
                className="absolute top-1/2 -translate-y-[135px] left-0 w-[200px] p-3 rounded-lg border border-border bg-card/95 backdrop-blur-xl"
                style={{
                  boxShadow:
                    "0 20px 70px -15px rgba(0, 0, 0, 0.04), 0 10px 40px -10px rgba(0, 0, 0, 0.02), 0 5px 15px -5px rgba(0, 0, 0, 0.015)",
                }}
              >
                <BorderBeam
                  size={150}
                  duration={12}
                  colorFrom="#22d3ee"
                  colorTo="#22d3ee"
                />
                <div className="h-20 bg-gradient-to-br from-card to-muted/20 rounded mb-2 flex items-center justify-center">
                  <img
                    src="/black-logo.png"
                    alt="Netrim"
                    className="h-12 w-12 object-contain dark:hidden"
                    loading="lazy"
                    width="48"
                    height="48"
                  />
                  <img
                    src="/white-logo.png"
                    alt="Netrim"
                    className="h-12 w-12 object-contain hidden dark:block"
                    loading="lazy"
                    width="48"
                    height="48"
                  />
                </div>
                <div className="h-2 w-24 bg-muted-foreground/20 rounded mb-1" />
                <div className="h-2 w-16 bg-muted-foreground/10 rounded" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid System Global - Enveloppe tout le contenu après le hero */}
      <div className="px-8 md:px-16 lg:px-24">
        <Grid.System guideWidth={1} unstable_useContainer>
          <Grid.Grid columns={12}>
            {/* Types de sites */}
            <Grid.Cell column="1/13" solid>
              <section className="pt-grid pb-0 relative overflow-hidden">
                <div className="container-grid relative z-10">
                  <div className="text-center mb-grid-1">
                    <h2 className="text-heading-48 mb-grid-0.5 tracking-tight">
                      Ce que nous construisons
                    </h2>
                    <p className="text-copy-18 text-muted-foreground max-w-xl mx-auto">
                      Des solutions digitales adaptées à vos objectifs, toutes
                      optimisées pour la performance et la conversion
                    </p>
                  </div>
                </div>
              </section>
            </Grid.Cell>

            {/* Types de sites - Cards en 4 colonnes */}
            {[
              {
                icon: Globe,
                title: "Sites vitrines",
                description:
                  "Pages modernes et élégantes pour présenter votre activité",
                tags: ["SEO-ready", "Mobile-first"],
                visual: "browser",
              },
              {
                icon: ShoppingCart,
                title: "Sites e-commerce",
                description:
                  "Boutiques en ligne performantes avec expérience d'achat fluide",
                tags: ["Conversion", "Paiements"],
                visual: "products",
              },
              {
                icon: Target,
                title: "Landing pages",
                description:
                  "Pages ultra-ciblées pour vos campagnes marketing et conversions",
                tags: ["A/B Testing", "Analytics"],
                visual: "input",
              },
              {
                icon: RefreshCw,
                title: "Refontes & Optimisations",
                description:
                  "Améliorez un site existant en performance et design",
                tags: ["Audit", "Migration"],
                visual: "domains",
              },
            ].map((item, idx) => (
              <Grid.Cell
                key={item.title}
                column={`${1 + idx * 3}/${4 + idx * 3}`}
                solid
              >
                <div className="group bg-card hover:bg-muted/5 transition-all cursor-default relative overflow-hidden h-full flex flex-col">
                  {/* Different visual mockups */}
                  <div className="h-40 relative p-4">
                    {/* Browser mockup */}
                    {item.visual === "browser" && (
                      <>
                        <div className="flex gap-1 mb-2">
                          <div className="w-2 h-2 rounded-full bg-red-500/60" />
                          <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                          <div className="w-2 h-2 rounded-full bg-green-500/60" />
                        </div>
                        <div className="space-y-2 px-2">
                          {/* Hero section mini */}
                          <div className="text-center space-y-1 py-1.5">
                            <div
                              className="text-lg font-bold bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent animate-shimmer"
                              style={{ backgroundSize: "200% 100%" }}
                            >
                              Votre marque
                            </div>
                            <div className="h-1 bg-foreground/10 w-2/3 mx-auto" />
                            <div className="h-1 bg-foreground/10 w-1/2 mx-auto" />
                          </div>
                          {/* CTA buttons */}
                          <div className="flex gap-2 justify-center pt-0.5">
                            <div className="h-3.5 w-14 bg-primary/40 border border-primary/50" />
                            <div className="h-3.5 w-14 bg-foreground/10 border border-border" />
                          </div>
                          {/* Features grid mini */}
                          <div className="grid grid-cols-3 gap-1.5 pt-1.5">
                            <div className="h-5 bg-foreground/5 border border-border/30" />
                            <div className="h-5 bg-foreground/5 border border-border/30" />
                            <div className="h-5 bg-foreground/5 border border-border/30" />
                          </div>
                        </div>
                      </>
                    )}

                    {/* Products mockup */}
                    {item.visual === "products" && (
                      <div className="space-y-3 px-3 py-4">
                        {/* Product grid - minimalist */}
                        <div className="grid grid-cols-3 gap-2">
                          <div className="space-y-1.5">
                            <div
                              className={`h-16 border ${
                                focusedProduct === 0
                                  ? "border-primary scale-105 bg-primary/10"
                                  : "border-border/50 scale-100"
                              }`}
                              style={{
                                transition:
                                  "all 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                            <div
                              className={`h-0.5 w-3/4 ${
                                focusedProduct === 0
                                  ? "bg-primary/40"
                                  : "bg-foreground/10"
                              }`}
                              style={{
                                transition:
                                  "colors 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                            <div
                              className={`h-0.5 w-1/2 ${
                                focusedProduct === 0
                                  ? "bg-primary/50"
                                  : "bg-foreground/10"
                              }`}
                              style={{
                                transition:
                                  "colors 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <div
                              className={`h-16 border ${
                                focusedProduct === 1
                                  ? "border-primary scale-105 bg-primary/10"
                                  : "border-border/50 scale-100"
                              }`}
                              style={{
                                transition:
                                  "all 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                            <div
                              className={`h-0.5 w-3/4 ${
                                focusedProduct === 1
                                  ? "bg-primary/40"
                                  : "bg-foreground/10"
                              }`}
                              style={{
                                transition:
                                  "colors 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                            <div
                              className={`h-0.5 w-1/2 ${
                                focusedProduct === 1
                                  ? "bg-primary/50"
                                  : "bg-foreground/10"
                              }`}
                              style={{
                                transition:
                                  "colors 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <div
                              className={`h-16 border ${
                                focusedProduct === 2
                                  ? "border-primary scale-105 bg-primary/10"
                                  : "border-border/50 scale-100"
                              }`}
                              style={{
                                transition:
                                  "all 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                            <div
                              className={`h-0.5 w-3/4 ${
                                focusedProduct === 2
                                  ? "bg-primary/40"
                                  : "bg-foreground/10"
                              }`}
                              style={{
                                transition:
                                  "colors 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                            <div
                              className={`h-0.5 w-1/2 ${
                                focusedProduct === 2
                                  ? "bg-primary/50"
                                  : "bg-foreground/10"
                              }`}
                              style={{
                                transition:
                                  "colors 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                              }}
                            />
                          </div>
                        </div>
                        {/* Cart indicator */}
                        <div className="flex justify-end pt-1">
                          <div className="h-4 w-12 bg-primary/20 border border-primary/30 flex items-center justify-center">
                            <div className="text-[8px] text-primary font-medium">
                              Panier
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Input/Chat mockup */}
                    {item.visual === "input" && (
                      <div className="flex flex-col justify-center h-full space-y-3">
                        <div className="flex items-center gap-2 px-3 py-2 border border-border">
                          <item.icon className="w-4 h-4 text-primary" />
                          <span className="text-xs text-muted-foreground">
                            {typedText}
                            <span className="animate-pulse">|</span>
                          </span>
                        </div>
                        <div className="px-3 py-4 border border-primary/30">
                          <div className="h-1 bg-foreground/10 w-full mb-2" />
                          <div className="h-1 bg-foreground/10 w-2/3" />
                        </div>
                      </div>
                    )}

                    {/* Before/After comparison mockup */}
                    {item.visual === "domains" && (
                      <div className="flex gap-2 items-center justify-center h-full px-2">
                        {/* Before - slow/outdated */}
                        <div
                          className={`flex-1 space-y-1.5 transition-opacity duration-500 ${
                            showAfter ? "opacity-20" : "opacity-100"
                          }`}
                        >
                          <div className="text-[8px] text-muted-foreground font-semibold mb-1">
                            AVANT
                          </div>
                          <div className="h-8 border border-border/30 flex items-center justify-center">
                            <div className="text-xs text-red-500/60">✕</div>
                          </div>
                          <div className="flex gap-1">
                            <div className="h-2 flex-1" />
                            <div className="h-2 flex-1" />
                          </div>
                        </div>

                        {/* Arrow */}
                        <div className="text-primary text-xl">→</div>

                        {/* After - fast/modern */}
                        <div
                          className={`flex-1 space-y-1.5 transition-opacity duration-500 ${
                            showAfter ? "opacity-100" : "opacity-40"
                          }`}
                        >
                          <div className="text-[8px] text-muted-foreground font-semibold mb-1">
                            APRÈS
                          </div>
                          <div className="h-8 border border-primary/30 flex items-center justify-center">
                            <div className="text-xs text-primary">✓</div>
                          </div>
                          <div className="flex gap-1">
                            <div className="h-2 flex-1" />
                            <div className="h-2 flex-1" />
                            <div className="h-2 flex-1" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1">
                    <h3 className="text-heading-24 mb-2">{item.title}</h3>
                    <p className="text-copy-14 text-muted-foreground mb-grid-0.5">
                      {item.description}
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 bg-primary/10 text-primary border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Grid.Cell>
            ))}

            {/* Résultats - Titre en 3 cellules */}
            <Grid.Cell column="1/5" solid>
              <div
                className="flex items-center justify-center"
                style={{ minHeight: "120px" }}
              >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                  Des
                </h2>
              </div>
            </Grid.Cell>
            <Grid.Cell column="5/9" solid>
              <div
                className="flex items-center justify-center"
                style={{ minHeight: "120px" }}
              >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gradient">
                  résultats
                </h2>
              </div>
            </Grid.Cell>
            <Grid.Cell column="9/13" solid>
              <div
                className="flex items-center justify-center"
                style={{ minHeight: "120px" }}
              >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                  mesurables
                </h2>
              </div>
            </Grid.Cell>

            {/* Résultats - Stats en 3 cellules */}
            {[
              {
                stat: "+47%",
                label: "Conversion",
                description: "En moyenne sur nos projets",
              },
              {
                stat: "< 1s",
                label: "Temps de chargement",
                description: "Optimisé Core Web Vitals",
              },
              {
                stat: "+35%",
                label: "Trafic organique",
                description: "Grâce au SEO technique",
              },
            ].map((item, idx) => (
              <Grid.Cell
                key={item.label}
                column={`${1 + idx * 4}/${5 + idx * 4}`}
                solid
              >
                <div className="bg-card overflow-hidden relative h-full flex flex-col">
                  {/* Dashboard/Analytics mockup */}
                  <div className="h-48 bg-background relative p-6">
                    {/* Chart bars effect */}
                    <div className="absolute bottom-8 left-6 right-6 flex items-end justify-between gap-2">
                      {[40, 60, 45, 80, 65, 90, 75].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-primary/30 transition-all"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>

                    {/* Big stat overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-transparent via-background/80 to-background">
                      <div className="text-center">
                        <div className="text-5xl md:text-6xl font-bold animate-shine bg-[linear-gradient(110deg,#737373,45%,#d4d4d8,55%,#737373)] dark:bg-[linear-gradient(110deg,#a1a1aa,45%,#fafafa,55%,#a1a1aa)] bg-[length:200%_100%] bg-clip-text text-transparent">
                          {item.stat}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 text-center">
                    <div className="text-lg font-semibold mb-2">
                      {item.label}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {item.description}
                    </div>
                  </div>
                </div>
              </Grid.Cell>
            ))}

            {/* Process - Nouveau système FeatureCard */}
            <Grid.Cell column="1/13" solid>
              <section className="py-grid relative overflow-hidden bg-card">
                <div className="container-grid relative z-10">
                  <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                      Un processus clair
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                      De l'idée au site en ligne, un accompagnement à chaque
                      étape
                    </p>
                  </div>
                  <FeatureCard
                    data={[
                      {
                        id: 1,
                        title: "01. Découverte & Stratégie",
                        content:
                          "Analyse de vos objectifs, audience et concurrents pour définir la meilleure approche",
                        visual: (
                          <div className="h-full w-full relative p-6 flex items-center justify-center overflow-hidden">
                            <div className="relative z-10 space-y-4 w-full max-w-md">
                              {/* Objectifs Business */}
                              <div className="flex items-center gap-3 p-4 bg-card border border-border relative overflow-hidden">
                                <Target className="w-6 h-6 text-primary animate-pulse" />
                                <div className="flex-1">
                                  <div className="text-xs font-semibold mb-2">
                                    Objectifs Business
                                  </div>
                                  <div className="h-2 w-full bg-foreground/10 rounded" />
                                </div>
                              </div>
                              {/* Analyse Audience */}
                              <div className="flex items-center gap-3 p-4 bg-card border border-border">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                  <div
                                    className="w-5 h-5 rounded-full border-2 border-primary/50 border-t-primary animate-spin"
                                    style={{ animationDuration: "3s" }}
                                  />
                                </div>
                                <div className="flex-1 space-y-2">
                                  <div className="text-xs font-semibold mb-1">
                                    Analyse Audience
                                  </div>
                                  <div className="h-2 w-full bg-foreground/10 rounded" />
                                  <div className="h-2 w-3/4 bg-foreground/10 rounded" />
                                </div>
                              </div>
                              {/* Métriques de succès */}
                              <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 bg-card border border-primary/30 text-center relative overflow-hidden">
                                  <div className="absolute inset-0 bg-primary/5" />
                                  <div className="relative">
                                    <div className="text-2xl font-bold text-gradient mb-1">
                                      +47%
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                      Conversions
                                    </div>
                                  </div>
                                </div>
                                <div className="p-3 bg-card border border-primary/30 text-center relative overflow-hidden">
                                  <div className="absolute inset-0 bg-primary/5" />
                                  <div className="relative">
                                    <div className="text-2xl font-bold text-gradient mb-1">
                                      ×2.5
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                      ROI
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ),
                        icon: Target,
                      },
                      {
                        id: 2,
                        title: "02. Design & Prototype",
                        content:
                          "Création de maquettes modernes et prototypes interactifs validés avec vous",
                        visual: (
                          <div className="h-full w-full relative p-6 overflow-hidden">
                            <div className="relative z-10 space-y-3">
                              <div className="flex items-center gap-2 mb-4">
                                <Palette className="w-5 h-5 text-primary" />
                                <div className="text-xs font-semibold">
                                  Design System
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                {[
                                  {
                                    name: "Header",
                                    h: "h-8",
                                    gradient: "from-primary/20",
                                  },
                                  {
                                    name: "Hero",
                                    h: "h-16",
                                    gradient: "from-primary/30",
                                  },
                                  {
                                    name: "Cards",
                                    h: "h-12",
                                    gradient: "from-primary/25",
                                  },
                                  {
                                    name: "Footer",
                                    h: "h-6",
                                    gradient: "from-primary/15",
                                  },
                                ].map((layer, i) => (
                                  <div
                                    key={i}
                                    className="p-2 bg-card border border-border space-y-1"
                                  >
                                    <div className="text-[10px] font-medium text-muted-foreground">
                                      {layer.name}
                                    </div>
                                    <div
                                      className={`w-full ${layer.h} bg-gradient-to-r ${layer.gradient} to-transparent border border-border relative overflow-hidden`}
                                    >
                                      <div className="absolute inset-0 bg-grid-white/5" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="flex gap-2 mt-3 items-center">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#6366f1] border border-border" />
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] border border-border" />
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#a855f7] to-[#22d3ee] border border-border" />
                                <div className="flex gap-1 ml-auto">
                                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                  <div
                                    className="w-2 h-2 rounded-full bg-primary/50 animate-pulse"
                                    style={{ animationDelay: "150ms" }}
                                  />
                                  <div
                                    className="w-2 h-2 rounded-full bg-primary/30 animate-pulse"
                                    style={{ animationDelay: "300ms" }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ),
                        icon: Palette,
                      },
                      {
                        id: 3,
                        title: "03. Développement & Optimisation",
                        content:
                          "Code propre et performant avec les technologies les plus récentes",
                        visual: (
                          <div className="h-full w-full relative p-6 overflow-hidden">
                            <div className="relative z-10 space-y-3">
                              <div className="flex items-center gap-2 p-3 bg-card border border-border">
                                <Code2 className="w-5 h-5 text-primary" />
                                <div className="text-xs font-semibold">
                                  Développement
                                </div>
                              </div>
                              {/* Code Editor */}
                              <div className="p-4 bg-card border border-border space-y-2 font-mono text-xs">
                                <div className="flex gap-2 items-center">
                                  <span className="text-primary">const</span>
                                  <span className="text-foreground/70">
                                    app
                                  </span>
                                  <span className="text-muted-foreground">
                                    =
                                  </span>
                                  <span className="text-[#22d3ee]">
                                    createApp
                                  </span>
                                  <span className="text-muted-foreground">
                                    ()
                                  </span>
                                </div>
                                <div className="flex gap-2 pl-4 items-center">
                                  <span className="text-foreground/70">
                                    .use
                                  </span>
                                  <span className="text-muted-foreground">
                                    (
                                  </span>
                                  <span className="text-[#a855f7]">router</span>
                                  <span className="text-muted-foreground">
                                    )
                                  </span>
                                </div>
                                <div className="flex gap-2 pl-4 items-center">
                                  <span className="text-foreground/70">
                                    .use
                                  </span>
                                  <span className="text-muted-foreground">
                                    (
                                  </span>
                                  <span className="text-[#a855f7]">store</span>
                                  <span className="text-muted-foreground">
                                    )
                                  </span>
                                </div>
                              </div>
                              {/* Git & Testing */}
                              <div className="grid grid-cols-2 gap-2">
                                <div className="p-2 bg-card border border-border space-y-1">
                                  <div className="text-[10px] font-medium text-muted-foreground">
                                    Git Status
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <span className="text-[10px] text-foreground/70">
                                      main
                                    </span>
                                  </div>
                                  <div className="text-[10px] text-primary">
                                    +12 commits
                                  </div>
                                </div>
                                <div className="p-2 bg-card border border-border space-y-1">
                                  <div className="text-[10px] font-medium text-muted-foreground">
                                    Tests
                                  </div>
                                  <div className="text-[10px] text-green-500">
                                    ✓ 24 passed
                                  </div>
                                  <div className="text-[10px] text-muted-foreground">
                                    0 failed
                                  </div>
                                </div>
                              </div>
                              {/* Build Status */}
                              <div className="flex items-center gap-2 p-3 bg-card border border-primary/30">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                <div className="text-xs font-medium text-primary">
                                  Building for production...
                                </div>
                              </div>
                            </div>
                          </div>
                        ),
                        icon: Code2,
                      },
                      {
                        id: 4,
                        title: "04. Lancement & Accompagnement",
                        content:
                          "Mise en ligne sécurisée, formation et support continu pour votre succès",
                        visual: (
                          <div className="h-full w-full relative p-6 flex items-center justify-center overflow-hidden">
                            <div className="relative z-10 space-y-4 w-full max-w-md">
                              {/* Deploy Status Header */}
                              <div className="flex items-center justify-between p-4 bg-card border border-border">
                                <div className="flex items-center gap-3">
                                  <Rocket className="w-6 h-6 text-primary" />
                                  <div>
                                    <div className="text-xs font-semibold">
                                      Production
                                    </div>
                                    <div className="text-[10px] text-muted-foreground">
                                      Deployed 2 min ago
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                                  <span className="text-xs font-medium text-green-500">
                                    Live
                                  </span>
                                </div>
                              </div>
                              {/* Performance Metrics */}
                              <div className="grid grid-cols-3 gap-3">
                                <div className="p-3 bg-card border border-border text-center space-y-1">
                                  <div className="text-xl font-bold text-gradient">
                                    100
                                  </div>
                                  <div className="text-[10px] text-muted-foreground">
                                    Performance
                                  </div>
                                  <div className="h-1.5 w-full bg-gradient-to-r from-green-500 to-green-400 rounded" />
                                </div>
                                <div className="p-3 bg-card border border-border text-center space-y-1">
                                  <div className="text-xl font-bold text-gradient">
                                    99%
                                  </div>
                                  <div className="text-[10px] text-muted-foreground">
                                    Uptime
                                  </div>
                                  <div className="h-1.5 w-full bg-gradient-to-r from-primary to-primary/50 rounded" />
                                </div>
                                <div className="p-3 bg-card border border-border text-center space-y-1">
                                  <div className="text-xl font-bold text-gradient">
                                    &lt;1s
                                  </div>
                                  <div className="text-[10px] text-muted-foreground">
                                    Load Time
                                  </div>
                                  <div className="h-1.5 w-full bg-gradient-to-r from-[#22d3ee] to-[#6366f1] rounded" />
                                </div>
                              </div>
                              {/* CDN & Monitoring */}
                              <div className="grid grid-cols-2 gap-2">
                                <div className="p-2 bg-card border border-border space-y-1">
                                  <div className="text-[10px] font-medium text-muted-foreground">
                                    CDN Status
                                  </div>
                                  <div className="flex gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                  </div>
                                  <div className="text-[10px] text-green-500">
                                    All nodes active
                                  </div>
                                </div>
                                <div className="p-2 bg-card border border-border space-y-1">
                                  <div className="text-[10px] font-medium text-muted-foreground">
                                    Monitoring
                                  </div>
                                  <div className="flex items-end gap-0.5 h-6">
                                    {[40, 60, 45, 70, 50, 80, 65].map(
                                      (h, i) => (
                                        <div
                                          key={i}
                                          className="flex-1 bg-primary/30 rounded-t"
                                          style={{ height: `${h}%` }}
                                        />
                                      )
                                    )}
                                  </div>
                                </div>
                              </div>
                              {/* Support Badge */}
                              <div className="p-3 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                <span className="text-xs font-medium">
                                  Support actif 24/7
                                </span>
                              </div>
                            </div>
                          </div>
                        ),
                        icon: Rocket,
                      },
                    ]}
                    collapseDelay={4000}
                    linePosition="left"
                  />
                </div>
              </section>
            </Grid.Cell>

            {/* Stack - Titre */}
            <Grid.Cell column="1/13" solid>
              <section className="pt-grid relative overflow-hidden">
                <div className="container-grid relative z-10">
                  <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                      Un stack <span className="text-gradient">moderne</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
                      Nous utilisons les frameworks et outils les plus
                      performants pour créer des sites rapides, sécurisés et
                      durables
                    </p>
                  </div>
                </div>
              </section>
            </Grid.Cell>

            {/* Stack - 6 technos */}
            {[
              {
                name: "Next.js",
                slug: "nextdotjs",
                description:
                  "Framework React pour des applications web ultra-rapides avec rendu côté serveur et génération statique.",
              },
              {
                name: "React",
                slug: "react",
                description:
                  "Bibliothèque JavaScript pour créer des interfaces utilisateur interactives et réactives.",
              },
              {
                name: "TypeScript",
                slug: "typescript",
                description:
                  "JavaScript typé pour un code plus robuste, maintenable et sans erreurs.",
              },
              {
                name: "Tailwind",
                slug: "tailwindcss",
                description:
                  "Framework CSS utility-first pour un design rapide et personnalisable.",
              },
              {
                name: "Shopify",
                slug: "shopify",
                description:
                  "Plateforme e-commerce complète pour créer des boutiques en ligne performantes.",
              },
              {
                name: "WordPress",
                slug: "wordpress",
                description:
                  "CMS flexible et puissant pour des sites web faciles à gérer et à maintenir.",
              },
            ].map((tech, idx) => (
              <Grid.Cell
                key={tech.name}
                column={`${1 + idx * 2}/${3 + idx * 2}`}
                solid
              >
                <button
                  onClick={() => {
                    setSelectedTech(
                      selectedTech === tech.name ? null : tech.name
                    );
                    setTechCycleDelay(5000);
                  }}
                  className="p-4 bg-card cursor-pointer w-full h-full relative overflow-hidden"
                  style={{
                    transition: "all 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                  }}
                  onMouseEnter={(e) => {
                    if (selectedTech !== tech.name) {
                      e.currentTarget.style.borderBottomColor =
                        "hsl(var(--primary) / 0.5)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedTech !== tech.name) {
                      e.currentTarget.style.borderBottomColor = "";
                    }
                  }}
                >
                  {selectedTech === tech.name && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-r from-[#22d3ee] via-[#6366f1] to-[#a855f7] blur-2xl opacity-60 animate-pulse will-change-transform"></div>
                    </div>
                  )}
                  <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center relative">
                    {tech.slug === "nextdotjs" ? (
                      <>
                        <img
                          src="https://cdn.simpleicons.org/nextdotjs/000000"
                          alt={tech.name}
                          className="w-10 h-10 dark:hidden"
                          style={{ filter: "grayscale(0%)" }}
                          loading="lazy"
                          width="40"
                          height="40"
                        />
                        <img
                          src="https://cdn.simpleicons.org/nextdotjs/ffffff"
                          alt={tech.name}
                          className="w-10 h-10 hidden dark:block"
                          style={{ filter: "grayscale(0%)" }}
                          loading="lazy"
                          width="40"
                          height="40"
                        />
                      </>
                    ) : (
                      <img
                        src={`https://cdn.simpleicons.org/${tech.slug}`}
                        alt={tech.name}
                        className="w-10 h-10 dark:invert"
                        style={{ filter: "grayscale(0%)" }}
                        loading="lazy"
                        width="40"
                        height="40"
                      />
                    )}
                  </div>
                  <div className="text-sm font-semibold">
                    {selectedTech === tech.name ? (
                      <AuroraText>{tech.name}</AuroraText>
                    ) : (
                      tech.name
                    )}
                  </div>
                </button>
              </Grid.Cell>
            ))}

            {/* Description dynamique */}
            <Grid.Cell column="1/13" solid>
              {selectedTech && (
                <div
                  className="p-6 bg-card text-left"
                  style={{
                    transition: "all 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                  }}
                >
                  <h3 className="font-semibold mb-2 text-primary">
                    {selectedTech}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {
                      [
                        {
                          name: "Next.js",
                          description:
                            "Framework React pour des applications web ultra-rapides avec rendu côté serveur et génération statique.",
                        },
                        {
                          name: "React",
                          description:
                            "Bibliothèque JavaScript pour créer des interfaces utilisateur interactives et réactives.",
                        },
                        {
                          name: "TypeScript",
                          description:
                            "JavaScript typé pour un code plus robuste, maintenable et sans erreurs.",
                        },
                        {
                          name: "Tailwind",
                          description:
                            "Framework CSS utility-first pour un design rapide et personnalisable.",
                        },
                        {
                          name: "Shopify",
                          description:
                            "Plateforme e-commerce complète pour créer des boutiques en ligne performantes.",
                        },
                        {
                          name: "WordPress",
                          description:
                            "CMS flexible et puissant pour des sites web faciles à gérer et à maintenir.",
                        },
                      ].find((t) => t.name === selectedTech)?.description
                    }
                  </p>
                </div>
              )}
            </Grid.Cell>

            {/* Infrastructure */}
            <Grid.Cell column="1/13" solid className="border-0">
              <div className="p-8 bg-card text-left border-b border-border">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">
                      Infrastructure prise en charge
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      CDN global, HTTPS automatique, optimisation des images,
                      cache intelligent et monitoring 24/7 pour des sites
                      toujours performants
                    </p>
                  </div>
                </div>
              </div>
            </Grid.Cell>

            {/* Pricing Section */}
            <Grid.Cell column="1/13" solid>
              <section className="pt-grid pb-grid">
                <div className="relative z-10">
                  <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                      Nos offres de création de site
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                      Des packs adaptés à chaque besoin, avec hébergement et
                      domaine offerts la première année.
                    </p>
                  </div>
                  <div className="grid grid-cols-4 gap-0 overflow-hidden">
                    {/* Plan Vitrine */}
                    <div className="bg-card border-t border-b p-8 flex flex-col items-center shadow-none">
                      <h3 className="text-xl font-bold mb-2">Site Vitrine</h3>
                      <div className="flex items-end gap-2 mb-4">
                        <span className="text-4xl font-extrabold text-primary">
                          799€
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                          999€
                        </span>
                      </div>
                      <ul className="mb-6 text-left space-y-2 text-sm">
                        <li>Jusqu'à 5 pages personnalisées</li>
                        <li>Design moderne et responsive</li>
                        <li>Optimisation SEO de base</li>
                        <li>Formulaire de contact</li>
                        <li>Livraison rapide</li>
                      </ul>
                      <div className="mt-auto text-xs text-muted-foreground">
                        Maintenance offerte 3 mois
                      </div>
                    </div>
                    {/* Plan Pro */}
                    <div className="bg-card border-t border-b border-l border-border p-8 flex flex-col items-center shadow-none z-10">
                      <h3 className="text-xl font-bold mb-2">Site Pro</h3>
                      <div className="flex items-end gap-2 mb-4">
                        <span className="text-4xl font-extrabold text-primary">
                          1499€
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                          1899€
                        </span>
                      </div>
                      <ul className="mb-6 text-left space-y-2 text-sm">
                        <li>Jusqu'à 12 pages personnalisées</li>
                        <li>Design sur-mesure</li>
                        <li>SEO avancé</li>
                        <li>Blog ou catalogue produits</li>
                        <li>Intégration réseaux sociaux</li>
                        <li>Fonctionnalités avancées</li>
                      </ul>
                      <div className="mt-auto text-xs text-muted-foreground">
                        Maintenance offerte 6 mois
                      </div>
                    </div>
                    {/* Plan E-commerce */}
                    <div className="bg-card border-t border-b border-l border-border p-8 flex flex-col items-center shadow-none">
                      <h3 className="text-xl font-bold mb-2">E-commerce</h3>
                      <div className="flex items-end gap-2 mb-4">
                        <span className="text-4xl font-extrabold text-primary">
                          2999€
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                          3499€
                        </span>
                      </div>
                      <ul className="mb-6 text-left space-y-2 text-sm">
                        <li>Boutique en ligne complète</li>
                        <li>Gestion catalogue & paiements</li>
                        <li>Pages illimitées</li>
                        <li>Optimisation conversion</li>
                        <li>Intégration solutions de paiement</li>
                        <li>Accompagnement personnalisé</li>
                      </ul>
                      <div className="mt-auto text-xs text-muted-foreground">
                        Maintenance offerte 1 an
                      </div>
                    </div>
                    {/* Plan Custom */}
                    <div className="bg-card border-t border-b border-l border-border p-8 flex flex-col items-center shadow-none relative">
                      <span className="absolute top-4 right-4 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        Sur devis
                      </span>
                      <h3 className="text-xl font-bold mb-2">Plan Custom</h3>
                      <div className="flex items-end gap-2 mb-4">
                        <span className="text-3xl font-extrabold text-primary">
                          Sur devis
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                          —
                        </span>
                      </div>
                      <ul className="mb-6 text-left space-y-2 text-sm">
                        <li>Fonctionnalités sur-mesure</li>
                        <li>Intégrations avancées</li>
                        <li>Accompagnement dédié</li>
                        <li>Design & développement personnalisés</li>
                        <li>Options e-commerce, SaaS, API...</li>
                        <li>Devis rapide sous 24h</li>
                      </ul>
                      <div className="mt-auto text-xs text-muted-foreground">
                        Maintenance sur-mesure
                      </div>
                    </div>
                  </div>
                  <div className="text-center mt-10 text-sm text-muted-foreground">
                    Hébergement &amp; domaine offerts 1 an sur tous les plans.
                  </div>
                </div>
              </section>
            </Grid.Cell>
          </Grid.Grid>
        </Grid.System>
      </div>

      {/* Globe Section */}
      <GlobeSection />

      {/* CTA Principal */}
      <section className="py-grid relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="container-grid text-center relative z-10">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Prêt à lancer votre{" "}
              <span className="text-gradient">prochain site</span> ?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Discutons de votre projet et découvrons comment nous pouvons vous
              aider à atteindre vos objectifs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="group text-base px-8 py-6 bg-gradient-to-r from-[#22d3ee] to-[#6366f1] transition-all"
                  style={{ boxShadow: "0 0 0 0 rgba(34, 211, 238, 0)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow =
                      "0 25px 70px -15px rgba(34, 211, 238, 0.10), 0 15px 40px -12px rgba(99, 102, 241, 0.08), 0 5px 15px -8px rgba(34, 211, 238, 0.06)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow =
                      "0 0 0 0 rgba(34, 211, 238, 0)")
                  }
                >
                  Planifier un appel
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8 py-6"
                >
                  Voir nos offres
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-grid">
        <div className="container-grid">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Questions fréquentes
            </h2>
          </div>

          <div className="border-l border-t border-border">
            {[
              {
                question: "Quels sont vos délais de réalisation ?",
                answer:
                  "Un site vitrine prend généralement 4-6 semaines, un e-commerce 8-12 semaines. Nous adaptons le planning à vos contraintes et besoins spécifiques.",
              },
              {
                question: "Proposez-vous la maintenance après livraison ?",
                answer:
                  "Oui, nous offrons des contrats de maintenance incluant mises à jour, sauvegardes, monitoring et support technique continu.",
              },
              {
                question: "Comment gérez-vous le SEO ?",
                answer:
                  "Le SEO technique est intégré dès la conception : structure optimisée, balises meta, vitesse de chargement, mobile-first. Nous proposons aussi du SEO éditorial en option.",
              },
              {
                question: "Quels sont vos tarifs ?",
                answer:
                  "Les tarifs varient selon la complexité du projet. Un site vitrine démarre à partir de 2500€, un e-commerce à partir de 5000€. Contactez-nous pour un devis personnalisé.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="border-r border-b border-border bg-card"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-muted/50 transition-colors"
                >
                  <span className="font-semibold pr-8">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 border-t border-border">
                    <p className="text-muted-foreground leading-relaxed pt-4">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
