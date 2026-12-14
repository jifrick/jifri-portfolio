import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title = 'Jifri C.K. · Full-Stack Developer & Yawmatic Founder',
  description = 'Portfolio of Jifri C.K., full-stack web developer and founder of Yawmatic. Explore websites, web apps, and software projects.'
}) => {
  useEffect(() => {
    document.title = title.includes('Jifri C.K.') ? title : `${title} — Jifri C.K.`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
};
