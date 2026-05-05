import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

// Modo "coming soon": no indexar nada mientras la web esta en construccion.
// Cuando vuelva la web definitiva, restaurar la version comentada abajo.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        disallow: '/',
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };

  // Configuracion para web definitiva (restaurar cuando termine el coming soon):
  // return {
  //   rules: [
  //     { userAgent: '*', allow: '/', disallow: ['/admin', '/admin/*', '/api/'] },
  //   ],
  //   sitemap: `${siteConfig.url}/sitemap.xml`,
  //   host: siteConfig.url,
  // };
}
