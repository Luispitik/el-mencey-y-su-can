import Image from 'next/image';
import { siteConfig } from '@/lib/site-config';

export function MenceySection() {
  return (
    <section id="taller" className="section mencey">
      <div className="container-x">
        <div className="section-header reveal">
          <span className="chapter">Nuestro taller</span>
          <h2 className="h2">
            Artesanía Tecnológica con <em>Identidad Canaria</em>.
          </h2>
        </div>
        <div className="mencey-content">
          <div className="mencey-media reveal">
            <div className="mencey-media-primary">
              <Image
                src="/imgs_videos/IMG_20230221_135456 (1).jpg"
                alt="Taller El Mencey y Su Can — fabricación artesanal de ortopedia canina"
                fill
                sizes="(min-width: 880px) 50vw, 100vw"
              />
            </div>
          </div>
          <div className="reveal delay-1">
            <p className="mencey-text">
              Llevar el nombre de los{' '}
              <strong>antiguos reyes de nuestra tierra</strong> nos compromete a
              la excelencia. En nuestro taller de La Gallega, combinamos la
              precisión técnica con el mimo de lo artesanal. Colaboramos con los
              mejores veterinarios de las islas para asegurar que cada prótesis
              sea una extensión real del tratamiento médico de tu mascota.
            </p>
            <blockquote className="mencey-quote">
              &ldquo;Cada dispositivo sale del taller con el nombre del perro
              que va a llevarlo. Eso no es marketing — es la única manera que
              conocemos de hacer ortopedia.&rdquo;
            </blockquote>
            <div className="stats">
              {siteConfig.stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
