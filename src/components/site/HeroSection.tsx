import Image from 'next/image';
import { siteConfig } from '@/lib/site-config';

export function HeroSection() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-art">
        <Image
          src="/imgs_videos/lateral.jpg"
          alt="Perro con silla de ruedas a medida fabricada en Tenerife"
          fill
          priority
          sizes="(min-width: 980px) 60vw, 100vw"
          className="hero-photo"
        />
        <span className="hero-art-tag">Ortopedia para devolver libertad</span>
      </div>
      <div className="hero-text">
        <span className="eyebrow with-line">{siteConfig.hero.eyebrow}</span>
        <h1 className="h1">
          {siteConfig.hero.titleLead}
          <br />
          devolvemos la <em>libertad</em> y la dignidad a tu compañero.
        </h1>
        <p className="lead">{siteConfig.hero.lead}</p>
        <div className="hero-actions">
          <a href={siteConfig.hero.primaryCta.href} className="btn-primary">
            {siteConfig.hero.primaryCta.label}
          </a>
          <a href={siteConfig.hero.secondaryCta.href} className="btn-ghost">
            {siteConfig.hero.secondaryCta.label} →
          </a>
        </div>
      </div>
    </section>
  );
}
