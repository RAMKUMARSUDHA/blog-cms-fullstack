import { Helmet } from 'react-helmet-async';

export const SEO = ({
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  schemaData = null,
}) => {
  const defaultTitle = 'KRONOS | Editorial Tech & Architecture Blog';
  const defaultDesc =
    'A premier technology publication exploring distributed systems, modern web engineering, AI agents, and resilient cloud architectures.';
  const defaultImage =
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80';

  const finalTitle = title ? `${title} | KRONOS` : defaultTitle;
  const finalDesc = description || defaultDesc;
  const finalImage = ogImage || defaultImage;
  const finalUrl = canonicalUrl || (typeof window !== 'undefined' ? window.location.href : '');

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDesc} />
      {finalUrl && <link rel="canonical" href={finalUrl} />}

      {/* Open Graph */}
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:url" content={finalUrl} />
      <meta property="og:type" content={ogType} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDesc} />
      <meta name="twitter:image" content={finalImage} />

      {/* JSON-LD Structured Data */}
      {schemaData && (
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      )}
    </Helmet>
  );
};
