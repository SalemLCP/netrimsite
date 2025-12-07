import { Contact } from "../components/Contact";
import { SEO } from "../components/SEO";

export function ContactPage() {
  return (
    <>
      <SEO
        title="Contact - Netrim | Démarrez Votre Projet Digital"
        description="Contactez-nous pour discuter de votre projet digital. Support 24/7 disponible. Transformons ensemble votre vision en réalité web exceptionnelle."
      />
      <div className="pt-20">
        <Contact />
      </div>
    </>
  );
}
