export const siteConfig = {
  name: 'Ortomascotas El Mencey y Su Can',
  shortName: 'El Mencey y Su Can',
  tagline: 'Porque su libertad no tiene precio.',
  description:
    'Fabricamos en Tenerife sillas de ruedas, prótesis y arneses de soporte a medida para perros con displasia, amputaciones o hernias discales. Artesanía técnica con identidad canaria.',
  shortDescription:
    'Especialistas en ortopedia animal a medida en Tenerife. Fabricamos soluciones técnicas que se adaptan a su cuerpo, no al revés.',
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://el-mencey-y-su-can.vercel.app',
  locale: 'es-ES',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? '34633835262',
  whatsappDisplay: '633 835 262',
  email: 'Elmenceyysucan@gmail.com',
  contact: {
    person: 'Juan Antonio',
    phone: '+34 633 835 262',
  },
  address: {
    street: 'Ctra General del Sur KM8',
    locality: 'Santa Cruz de Tenerife',
    region: 'Canarias',
    country: 'ES',
    postalCode: '38107',
    neighborhood: 'La Gallega',
  },
  hours: {
    days: 'Lunes a viernes',
    morning: '09:00 — 14:00',
    afternoon: '16:00 — 19:00',
  },
  socials: {
    instagram: '#',
    facebook: '#',
    linkedin: '#',
  },
  brand: {
    palette: {
      bg: '#fefcf8',
      bgWarm: '#f8f1e3',
      bgDeep: '#2d2517',
      accent: '#F37A24',
      accentDeep: '#B85416',
      sand: '#E5DCC8',
    },
    fonts: {
      display: 'Fraunces',
      body: 'Inter',
    },
  },
  hero: {
    eyebrow: 'Fabricación propia · Santa Cruz de Tenerife',
    titleLead: 'No vendemos aluminio,',
    titleHighlight: 'devolvemos la libertad y la dignidad a tu compañero.',
    lead: 'Especialistas en ortopedia animal a medida en Tenerife. Fabricamos soluciones técnicas que se adaptan a su cuerpo, no al revés.',
    primaryCta: { label: 'Solicitar consulta', href: '#contacto' },
    secondaryCta: { label: 'Ver casos de éxito', href: '#casos' },
  },
  stats: [
    { value: '7-10', label: 'días de fabricación, no semanas' },
    { value: '95%', label: 'se adaptan en la primera sesión' },
    { value: '100%', label: 'fabricado en Tenerife' },
    { value: '8 islas', label: 'cubiertas con envíos Su Can' },
  ],
  whatsappPrefilled:
    'Hola, me gustaría pedir información sobre una ortopedia a medida para mi perro.',
} as const;

export type SiteConfig = typeof siteConfig;

export const whatsappLink = (text?: string) => {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
};

export const navLinks = [
  { href: '#empatia', label: 'Empatía' },
  { href: '#ortopedia', label: 'Ortopedia a medida' },
  { href: '#sucan', label: 'Ayudas Su Can' },
  { href: '#taller', label: 'Nuestro taller' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacto', label: 'Contacto' },
] as const;
