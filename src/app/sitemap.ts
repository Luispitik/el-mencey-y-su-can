import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

// Modo "coming soon": solo se lista la home en el sitemap.
// Cuando vuelva la web definitiva, restaurar el sitemap completo con blog + posts publicados.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
