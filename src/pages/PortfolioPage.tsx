import { Portfolio } from "../components/Portfolio";
import { SEO } from "../components/SEO";

export function PortfolioPage() {
  return (
    <>
      <SEO
        title="Portfolio - Netrim | Nos Projets & Réalisations Web"
        description="Explorez notre portfolio de sites web et applications modernes. +100 projets réalisés pour des clients satisfaits. Découvrez notre expertise en design et développement."
      />
      <div className="pt-20">
        <Portfolio />
      </div>
    </>
  );
}
