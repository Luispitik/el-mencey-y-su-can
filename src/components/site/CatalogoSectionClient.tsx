'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { siteConfig, whatsappLink } from '@/lib/site-config';

type Problem = { id: string; label: string };
type Product = {
  id: string;
  name: string;
  family: string;
  summary: string;
  features: string[];
  image: string;
  imageAlt: string;
  problems: string[];
};

type Props = {
  problems: Problem[];
  products: Product[];
};

export function CatalogoSectionClient({ problems, products }: Props) {
  const [selected, setSelected] = useState<string[]>([]);

  const visible = useMemo(() => {
    if (selected.length === 0) return products;
    return products.filter((p) =>
      p.problems.some((tag) => selected.includes(tag))
    );
  }, [selected, products]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <section id="ortopedia" className="section catalogo">
      <div className="container-x">
        <div className="section-header reveal">
          <span className="chapter">Catálogo</span>
          <h2 className="h2">
            ¿Qué le pasa a tu <em>compañero</em>?
          </h2>
          <p className="section-lead">
            Selecciona el problema y te mostramos solo las soluciones que lo
            resuelven. Si lo que necesitas no aparece o no estás seguro,
            escríbenos por WhatsApp y lo valoramos contigo.
          </p>
        </div>

        <div className="catalog-filters reveal" role="group" aria-label="Filtrar por problema">
          {problems.map((p) => {
            const active = selected.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => toggle(p.id)}
                className={`catalog-chip${active ? ' active' : ''}`}
                aria-pressed={active}
              >
                {p.label}
              </button>
            );
          })}
          {selected.length > 0 ? (
            <button
              type="button"
              onClick={() => setSelected([])}
              className="catalog-chip catalog-chip-clear"
            >
              Limpiar filtros ✕
            </button>
          ) : null}
        </div>

        {visible.length === 0 ? (
          <div className="catalog-empty">
            <p>
              No tenemos un producto exacto para esa combinación. Cuéntanos el
              caso por WhatsApp y lo valoramos en el taller.
            </p>
            <a
              href={whatsappLink(siteConfig.whatsappPrefilled)}
              target="_blank"
              rel="noopener"
              className="btn-primary"
            >
              Hablar por WhatsApp
            </a>
          </div>
        ) : (
          <div className="catalog-grid reveal">
            {visible.map((product) => {
              const tags = problems.filter((p) =>
                product.problems.includes(p.id)
              );
              const ctaText = `Hola, me interesa ${product.name.toLowerCase()} para mi perro. Os cuento el caso para que me orientéis.`;
              return (
                <article key={product.id} className="catalog-card">
                  <div className="catalog-card-image">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 880px) 33vw, 100vw"
                    />
                    <span className="catalog-card-family">{product.family}</span>
                  </div>
                  <div className="catalog-card-body">
                    <h3>{product.name}</h3>
                    <p>{product.summary}</p>
                    <ul className="features">
                      {product.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <div className="catalog-card-tags">
                      {tags.map((tag) => (
                        <span key={tag.id} className="catalog-card-tag">
                          {tag.label}
                        </span>
                      ))}
                    </div>
                    <a
                      href={whatsappLink(ctaText)}
                      target="_blank"
                      rel="noopener"
                      className="card-cta"
                    >
                      Pedir presupuesto <span className="arrow">→</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
      <span
        id="sucan"
        aria-hidden="true"
        style={{ display: 'block', height: 0, marginTop: '-80px' }}
      />
    </section>
  );
}
