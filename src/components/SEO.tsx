import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { structuredData } from "@/lib/structured-data";

interface SEOProps {
  title?: string;
  description?: string;
  type?: string;
  image?: string;
}

export function SEO({
  title = "Netrim - Agence Digitale Innovante",
  description = "Nous concevons des sites web modernes, performants et sur-mesure qui transforment votre vision en réalité digitale exceptionnelle.",
  type = "website",
  image = "/og-image.jpg",
}: SEOProps) {
  const location = useLocation();
  const url = `https://netrim.com${location.pathname}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data - Organization */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData.organization)}
      </script>

      {/* Structured Data - Website */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData.website)}
      </script>

      {/* Structured Data - Services (only on services page) */}
      {location.pathname === "/services" && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData.service)}
        </script>
      )}
    </Helmet>
  );
}
