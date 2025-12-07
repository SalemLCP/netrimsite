import { motion, useInView } from "framer-motion"
import { ExternalLink, ArrowRight } from "lucide-react"
import { useRef, useState } from "react"

const projects = [
  {
    title: "E-Commerce Luxe",
    category: "E-Commerce",
    description:
      "Plateforme de vente en ligne haut de gamme avec paiement sécurisé et gestion de stock.",
    tags: ["React", "Node.js", "Stripe"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Portfolio Architecte",
    category: "Portfolio",
    description:
      "Site vitrine élégant mettant en valeur les réalisations d'un cabinet d'architecture.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Application SaaS",
    category: "Application Web",
    description:
      "Plateforme SaaS complète avec tableau de bord et gestion d'utilisateurs.",
    tags: ["React", "TypeScript", "Firebase"],
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Restaurant Gastronomique",
    category: "Site Vitrine",
    description:
      "Site web moderne avec système de réservation en ligne et menu interactif.",
    tags: ["Vue.js", "Tailwind", "API"],
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Blog Lifestyle",
    category: "Blog",
    description:
      "Blog dynamique avec CMS personnalisé et optimisation SEO avancée.",
    tags: ["Next.js", "Sanity", "SEO"],
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    title: "Startup Tech",
    category: "Landing Page",
    description:
      "Landing page moderne et percutante pour une startup en pleine croissance.",
    tags: ["React", "Tailwind", "Animations"],
    gradient: "from-cyan-500 to-blue-500",
  },
]

export function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      id="portfolio"
      ref={ref}
      className="py-24 bg-gradient-to-b from-muted/20 to-background"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Nos <span className="text-gradient">Réalisations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez quelques-uns des projets web que nous avons créés avec
            passion
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300">
                {/* Gradient Header */}
                <div
                  className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                >
                  <motion.div
                    className="absolute inset-0 bg-black/20"
                    animate={{
                      opacity: hoveredIndex === index ? 0.4 : 0.2,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ExternalLink className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <button className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                    Voir le projet
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, rgba(var(--primary), 0.1) 0%, transparent 70%)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Prêt à créer votre projet de rêve ?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Commencer maintenant
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
