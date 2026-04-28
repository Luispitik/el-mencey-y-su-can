'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { navLinks, siteConfig, whatsappLink } from '@/lib/site-config';
import { WhatsappIcon } from './WhatsappIcon';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" id="site-header">
      <div className="site-header-inner">
        <Link href="/#inicio" className="brand" onClick={() => setOpen(false)}>
          <Image
            src="/logo.jpg"
            alt="El Mencey y Su Can"
            width={400}
            height={400}
            priority
            className="brand-logo"
          />
        </Link>
        <nav
          className={`main-nav${open ? ' open' : ''}`}
          aria-label="Principal"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={`/${link.href}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/blog" onClick={() => setOpen(false)}>
            Blog
          </Link>
        </nav>
        <a
          href={whatsappLink(siteConfig.whatsappPrefilled)}
          className="cta-whatsapp"
          target="_blank"
          rel="noopener"
        >
          <WhatsappIcon />
          WhatsApp directo
        </a>
        <button
          type="button"
          className="mobile-toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}
