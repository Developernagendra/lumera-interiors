import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export default function SEO({ title, description, keywords, ogImage, canonicalUrl }: SEOProps) {
  const defaultTitle = 'Lumera Interiors — Premium Interior Design Company';
  const defaultDesc = 'Luxury residential interior design, modular kitchen structures, living rooms, and turnkey architectural spaces designed by experts.';
  const defaultImage = 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80';

  const baseTitle = title ? `${title} | Lumera Interiors` : defaultTitle;
  const baseDesc = description || defaultDesc;
  const baseImage = ogImage || defaultImage;
  const currentUrl = canonicalUrl || window.location.href;

  const schemaJsonLD = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Luméra Interiors",
    "image": baseImage,
    "telephone": "+91 86031 29409",
    "email": "bandhusrma@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Darbhanga",
      "addressLocality": "Darbhanga",
      "addressRegion": "Bihar",
      "postalCode": "846004",
      "addressCountry": "IN"
    },
    "url": currentUrl
  };

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{baseTitle}</title>
      <meta name="description" content={baseDesc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph (Facebook / LinkedIn) */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={baseTitle} />
      <meta property="og:description" content={baseDesc} />
      <meta property="og:image" content={baseImage} />
      <meta property="og:url" content={currentUrl} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={baseTitle} />
      <meta name="twitter:description" content={baseDesc} />
      <meta name="twitter:image" content={baseImage} />

      {/* Structured Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schemaJsonLD)}
      </script>
    </Helmet>
  );
}
