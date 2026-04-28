'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import {
  createProduct,
  deleteProduct,
  updateProduct,
  type ActionState,
} from '@/app/admin/catalog/actions';
import { ProductImageUploader } from './ProductImageUploader';

const initial: ActionState = { ok: false };

export type ProductEditorProduct = {
  id: string;
  slug: string;
  name: string;
  family: 'Ortomascotas' | 'Su Can';
  summary: string;
  features: string[];
  image: string | null;
  image_alt: string;
  sort_order: number;
  active: boolean;
};

export type ProblemOption = {
  id: string;
  label: string;
};

type Props = {
  mode: 'new' | 'edit';
  problems: ProblemOption[];
  product?: ProductEditorProduct;
  selected?: string[];
  flash?: string;
};

export function ProductEditor({
  mode,
  problems,
  product,
  selected,
  flash,
}: Props) {
  const action = mode === 'new' ? createProduct : updateProduct;
  const [state, formAction, pending] = useActionState(action, initial);
  const [image, setImage] = useState<string>(product?.image ?? '');

  return (
    <>
      <h1 className="admin-page-title">
        {mode === 'new' ? 'Nuevo producto' : 'Editar producto'}
      </h1>
      <p className="admin-page-lead">
        Configura nombre, familia, descripción, características, imagen y los
        problemas que resuelve. El catálogo público se actualiza al guardar.
      </p>

      {flash ? <div className="alert alert-success">{flash}</div> : null}
      {state.error ? (
        <div className="alert alert-error">{state.error}</div>
      ) : null}
      {state.message ? (
        <div className="alert alert-success">{state.message}</div>
      ) : null}

      <div className="admin-card" style={{ padding: 32, marginBottom: 24 }}>
        <ProductImageUploader value={image} onUploaded={setImage} />
      </div>

      <form action={formAction} className="admin-card" style={{ padding: 32 }}>
        {product ? <input type="hidden" name="id" value={product.id} /> : null}
        <input type="hidden" name="image" value={image} />

        <div className="form-row split">
          <div className="field">
            <label htmlFor="name">Nombre</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={product?.name ?? ''}
            />
          </div>
          <div className="field">
            <label htmlFor="slug">Slug (opcional)</label>
            <input
              id="slug"
              name="slug"
              type="text"
              placeholder="se genera del nombre"
              defaultValue={product?.slug ?? ''}
            />
          </div>
        </div>

        <div className="form-row split">
          <div className="field">
            <label htmlFor="family">Familia</label>
            <select
              id="family"
              name="family"
              required
              defaultValue={product?.family ?? 'Ortomascotas'}
            >
              <option value="Ortomascotas">Ortomascotas</option>
              <option value="Su Can">Su Can</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="sort_order">Orden</label>
            <input
              id="sort_order"
              name="sort_order"
              type="number"
              defaultValue={product?.sort_order ?? 0}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="summary">Resumen</label>
            <textarea
              id="summary"
              name="summary"
              rows={3}
              defaultValue={product?.summary ?? ''}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="features">Características (una por línea)</label>
            <textarea
              id="features"
              name="features"
              rows={6}
              defaultValue={(product?.features ?? []).join('\n')}
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                fontSize: '13px',
              }}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="image_alt">Texto alternativo de la imagen</label>
            <input
              id="image_alt"
              name="image_alt"
              type="text"
              defaultValue={product?.image_alt ?? ''}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label>Problemas que resuelve</label>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '8px',
                marginTop: '6px',
              }}
            >
              {problems.map((p) => (
                <label
                  key={p.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '13px',
                    color: 'var(--text)',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    name="problems"
                    value={p.id}
                    defaultChecked={selected?.includes(p.id) ?? false}
                  />
                  {p.label}
                </label>
              ))}
              {problems.length === 0 ? (
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Crea problemas en{' '}
                  <Link href="/admin/catalog/problems">/admin/catalog/problems</Link>{' '}
                  primero.
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            margin: '8px 0 24px',
            cursor: 'pointer',
            fontSize: '14px',
            color: 'var(--text)',
          }}
        >
          <input
            type="checkbox"
            name="active"
            defaultChecked={product?.active ?? true}
          />
          Activo (visible en la web)
        </label>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button type="submit" className="btn-primary" disabled={pending}>
            {pending ? 'Guardando…' : mode === 'new' ? 'Crear' : 'Guardar'}
          </button>
          <Link href="/admin/catalog" className="btn-secondary">
            Cancelar
          </Link>
        </div>
      </form>

      {mode === 'edit' && product ? (
        <form
          action={deleteProduct}
          style={{ marginTop: '32px' }}
          onSubmit={(event) => {
            if (
              !confirm(
                '¿Borrar este producto? Esta acción no se puede deshacer.'
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="id" value={product.id} />
          <button type="submit" className="btn-danger">
            Borrar producto
          </button>
        </form>
      ) : null}
    </>
  );
}
