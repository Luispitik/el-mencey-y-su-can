import { siteConfig, whatsappLink } from '@/lib/site-config';
import { WhatsappIcon } from './WhatsappIcon';

export function WhatsappFab() {
  return (
    <a
      href={whatsappLink(siteConfig.whatsappPrefilled)}
      className="whatsapp-fab"
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp directo"
    >
      <WhatsappIcon />
    </a>
  );
}
