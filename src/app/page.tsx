import type { Metadata } from 'next';
import { ComingSoon } from '@/components/site/ComingSoon';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Próximamente`,
  },
  description: `Estamos preparando la nueva web de ${siteConfig.name}. Mientras tanto, contáctanos por WhatsApp ${siteConfig.whatsappDisplay} o email ${siteConfig.email}.`,
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function HomePage() {
  return <ComingSoon />;
}
