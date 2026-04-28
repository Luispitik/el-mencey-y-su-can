'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/app/admin/actions';

const items = [
  { href: '/admin', label: 'Inicio' },
  { href: '/admin/posts/new', label: 'Nuevo post' },
  { href: '/admin/catalog', label: 'Catálogo' },
  { href: '/admin/gallery', label: 'Galería' },
];

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();
  return (
    <nav className="admin-nav" aria-label="Admin">
      <div className="admin-nav-brand">
        Panel admin
        <em>El Mencey y Su Can</em>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={pathname === item.href ? 'active' : ''}
            >
              {item.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/"
            target="_blank"
            rel="noopener"
            style={{ marginTop: '12px' }}
          >
            Ver web pública ↗
          </Link>
        </li>
      </ul>
      <form action={signOut}>
        <p
          style={{
            fontSize: '11px',
            color: 'rgba(245, 237, 224, 0.5)',
            marginBottom: '8px',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          Sesión activa
        </p>
        <p
          style={{
            fontSize: '13px',
            color: 'rgba(245, 237, 224, 0.78)',
            marginBottom: '14px',
            wordBreak: 'break-all',
          }}
        >
          {email}
        </p>
        <button type="submit" className="logout-btn">
          Cerrar sesión
        </button>
      </form>
    </nav>
  );
}
