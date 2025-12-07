import { motion } from "framer-motion";
import {
  Palette,
  Code2,
  Smartphone,
  Rocket,
  Search,
  Settings,
} from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    icon: Palette,
    title: "Design UI/UX",
    description:
      "Création d'interfaces utilisateur modernes, intuitives et esthétiques qui captivent vos visiteurs.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Code2,
    title: "Développement Web",
    description:
      "Sites web performants et optimisés avec les dernières technologies (React, Next.js, etc.).",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Votre site s'adapte parfaitement à tous les écrans : mobile, tablette et desktop.",
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimisation maximale pour des temps de chargement ultra-rapides et un référencement optimal.",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
  {
    icon: Search,
    title: "SEO & Analytics",
    description:
      "Référencement naturel et suivi analytique pour maximiser votre visibilité en ligne.",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Settings,
    title: "Maintenance",
    description:
      "Support technique continu et mises à jour régulières pour garantir la pérennité de votre site.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      ref={ref}
      className="py-24 bg-gradient-to-b from-background to-muted/20"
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
            Nos <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une gamme complète de solutions digitales pour concrétiser vos
            ambitions en ligne
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative h-full p-8 rounded-2xl bg-card border border-border transition-all duration-300">
                  {/* Icon */}
                  <div
                    className={`inline-flex p-4 rounded-xl ${service.bgColor} mb-6 transition-transform duration-300`}
                  >
                    <Icon className={`w-8 h-8 ${service.color}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-4 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Besoin d'un service personnalisé ?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Discutons de votre projet
          </a>
        </motion.div>
      </div>
    </section>
  );
}
