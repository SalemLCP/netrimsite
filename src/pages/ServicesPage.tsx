import { Services } from "../components/Services";
import { SEO } from "../components/SEO";

export function ServicesPage() {
  return (
    <>
      <SEO
        title="Nos Services - Netrim | Design, Développement, Marketing Digital"
        description="Découvrez nos services : design UI/UX, développement web & mobile, e-commerce, optimisation SEO et maintenance. Solutions digitales complètes pour votre succès en ligne."
      />
      <div className="pt-20">
        <Services />
      </div>
    </>
  );
}
