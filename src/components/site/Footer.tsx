import Image from 'next/image';
import { siteConfig, whatsappLink } from '@/lib/site-config';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container-x">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image
              src="/logo.jpg"
              alt="El Mencey y Su Can"
              width={400}
              height={400}
              className="footer-logo"
            />

            <div className="footer-brand-name">
              Ortomascotas El Mencey
              <em>y Su Can</em>
            </div>
            <p className="footer-blurb">
              Ortopedia animal a medida fabricada en Tenerife. Sillas de ruedas,
              prótesis, arneses y protectores para perros con necesidades
              especiales — y para los humanos que los cuidan.
            </p>
            <p className="footer-tagline">&ldquo;{siteConfig.tagline}&rdquo;</p>
          </div>
          <div className="footer-col">
            <h4>Servicios</h4>
            <ul>
              <li>
                <a href="/#ortopedia">Sillas de ruedas</a>
              </li>
              <li>
                <a href="/#ortopedia">Prótesis y órtesis</a>
              </li>
              <li>
                <a href="/#sucan">Arneses de soporte</a>
              </li>
              <li>
                <a href="/#sucan">Protectores y botas</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contacto</h4>
            <ul>
              <li>
                <a
                  href={whatsappLink(siteConfig.whatsappPrefilled)}
                  target="_blank"
                  rel="noopener"
                >
                  WhatsApp {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <a href="/#contacto">{siteConfig.address.street}</a>
              </li>
              <li>
                <a href="/#contacto">{siteConfig.address.locality}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {siteConfig.name} · Todos los derechos reservados
          </span>
          <div className="socials">
            <a href={siteConfig.socials.instagram} aria-label="Instagram">
              IG
            </a>
            <a href={siteConfig.socials.facebook} aria-label="Facebook">
              FB
            </a>
            <a href={siteConfig.socials.linkedin} aria-label="LinkedIn">
              IN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
