import Image from 'next/image';
import { siteConfig, whatsappLink } from '@/lib/site-config';

export function ComingSoon() {
  const year = new Date().getFullYear();
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        background:
          'radial-gradient(ellipse at top, #FFF8EC 0%, #FEFCF8 55%, #F5EBD7 100%)',
        color: '#2D2517',
        textAlign: 'center',
        fontFamily: 'var(--font-body), -apple-system, Segoe UI, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: 640,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <Image
          src="/logo.jpg"
          alt={`${siteConfig.name} — logo`}
          width={140}
          height={140}
          priority
          style={{
            borderRadius: '50%',
            boxShadow: '0 8px 32px rgba(243, 122, 36, 0.18)',
          }}
        />

        <span
          style={{
            fontSize: 12,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#F37A24',
            fontWeight: 600,
          }}
        >
          Próximamente
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-display), Georgia, serif',
            fontSize: 'clamp(34px, 6vw, 52px)',
            lineHeight: 1.1,
            margin: 0,
            color: '#2D2517',
            fontWeight: 500,
          }}
        >
          Estamos preparando algo
          <br />
          <em style={{ color: '#F37A24', fontStyle: 'italic' }}>
            especial
          </em>{' '}
          para ti.
        </h1>

        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: '#5a4f3d',
            maxWidth: 520,
            margin: 0,
          }}
        >
          La web de <strong>{siteConfig.name}</strong> estará disponible en breve.
          Mientras tanto, si necesitas una ortopedia a medida para tu compañero
          puedes escribirnos directamente.
        </p>

        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: 8,
          }}
        >
          <a
            href={whatsappLink(siteConfig.whatsappPrefilled)}
            target="_blank"
            rel="noopener"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 26px',
              background: '#F37A24',
              color: '#fff',
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
              boxShadow: '0 6px 20px rgba(243, 122, 36, 0.32)',
              letterSpacing: '0.01em',
            }}
          >
            WhatsApp · {siteConfig.whatsappDisplay}
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '14px 26px',
              background: 'transparent',
              color: '#2D2517',
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
              border: '1.5px solid #2D2517',
            }}
          >
            {siteConfig.email}
          </a>
        </div>

        <p
          style={{
            fontSize: 14,
            color: '#8a7a5e',
            marginTop: 24,
            fontStyle: 'italic',
            fontFamily: 'var(--font-display), Georgia, serif',
          }}
        >
          {siteConfig.tagline}
        </p>

        <div
          style={{
            marginTop: 32,
            paddingTop: 20,
            borderTop: '1px solid rgba(45, 37, 23, 0.1)',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            fontSize: 13,
            color: '#8a7a5e',
          }}
        >
          <span>
            {siteConfig.address.street} · {siteConfig.address.locality}
          </span>
          <span>
            {siteConfig.hours.days} · {siteConfig.hours.morning} ·{' '}
            {siteConfig.hours.afternoon}
          </span>
          <span style={{ marginTop: 8, fontSize: 12 }}>
            © {year} {siteConfig.name}. Todos los derechos reservados.
          </span>
        </div>
      </div>
    </main>
  );
}
