import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description, keywords, canonical }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Liftpictures Fotosysteme",
          "description": "Seamless attraction photo solutions and sensor-free amusement photography systems",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Germany",
            "addressLocality": "Bad Salzuflen",
            "addressCountry": "DE"
          },
          "foundingDate": "2006",
          "serviceArea": {
            "@type": "Place",
            "name": "Worldwide"
          },
          "services": [
            "Sensor-free photo systems",
            "Automatic coaster photo capture",
            "Photo system integration for theme parks",
            "Souvenir photo technology"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEO;