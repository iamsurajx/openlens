import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords }) => {
  return (
    <Helmet>
      {/* Page ka Title */}
      <title>{title}</title>

      {/* Page ka Meta Description */}
      <meta name="description" content={description} />

      {/* Page ke Keywords (Agar bheje gaye hain tabhi show karega) */}
      {keywords && <meta name="keywords" content={keywords} />}
    </Helmet>
  );
};

export default SEO;