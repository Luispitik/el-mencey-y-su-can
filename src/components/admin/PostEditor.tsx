'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import {
  createPost,
  deletePost,
  updatePost,
  type ActionState,
} from '@/app/admin/actions';

const initial: ActionState = { ok: false };

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body_md: string;
  cover_image: string | null;
  published: boolean;
};

type Props = {
  mode: 'new' | 'edit';
  post?: Post;
  flash?: string;
};

export function PostEditor({ mode, post, flash }: Props) {
  const action = mode === 'new' ? createPost : updatePost;
  const [state, formAction, pending] = useActionState(action, initial);

  return (
    <>
      <h1 className="admin-page-title">
        {mode === 'new' ? 'Nuevo post' : 'Editar post'}
      </h1>
      <p className="admin-page-lead">
        Markdown con GFM. Las imágenes pueden venir de la galería o de cualquier
        URL pública.
      </p>

      {flash ? <div className="alert alert-success">{flash}</div> : null}
      {state.error ? (
        <div className="alert alert-error">{state.error}</div>
      ) : null}
      {state.message ? (
        <div className="alert alert-success">{state.message}</div>
      ) : null}

      <form action={formAction} className="admin-card" style={{ padding: 32 }}>
        {post ? <input type="hidden" name="id" value={post.id} /> : null}

        <div className="form-row split">
          <div className="field">
            <label htmlFor="title">Título</label>
            <input
              id="title"
              name="title"
              type="text"
              required
              defaultValue={post?.title ?? ''}
            />
          </div>
          <div className="field">
            <label htmlFor="slug">Slug (opcional)</label>
            <input
              id="slug"
              name="slug"
              type="text"
              placeholder="se genera del título"
              defaultValue={post?.slug ?? ''}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="excerpt">Resumen corto</label>
            <textarea
              id="excerpt"
              name="excerpt"
              rows={2}
              defaultValue={post?.excerpt ?? ''}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="cover_image">URL imagen de portada</label>
            <input
              id="cover_image"
              name="cover_image"
              type="url"
              placeholder="https://..."
              defaultValue={post?.cover_image ?? ''}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="body_md">Contenido (Markdown)</label>
            <textarea
              id="body_md"
              name="body_md"
              rows={18}
              defaultValue={post?.body_md ?? ''}
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace', fontSize: '14px' }}
            />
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
            name="published"
            defaultChecked={post?.published ?? false}
          />
          Publicado (visible en /blog)
        </label>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button type="submit" className="btn-primary" disabled={pending}>
            {pending ? 'Guardando…' : mode === 'new' ? 'Crear' : 'Guardar'}
          </button>
          <Link href="/admin" className="btn-secondary">
            Cancelar
          </Link>
        </div>
      </form>

      {mode === 'edit' && post ? (
        <form
          action={deletePost}
          style={{ marginTop: '32px' }}
          onSubmit={(event) => {
            if (
              !confirm(
                '¿Borrar este post? Esta acción no se puede deshacer.'
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="id" value={post.id} />
          <button type="submit" className="btn-danger">
            Borrar post
          </button>
        </form>
      ) : null}
    </>
  );
}
