import Link from 'next/link';
import {
  createProblemForm,
  deleteProblem,
  updateProblemForm,
} from '@/app/admin/catalog/actions';
import { ConfirmForm } from '@/components/admin/ConfirmForm';
import { createClient } from '@/lib/supabase/server';

type Problem = {
  id: string;
  label: string;
  sort_order: number;
  active: boolean;
};

export const dynamic = 'force-dynamic';

export default async function AdminProblemsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('catalog_problems')
    .select('id, label, sort_order, active')
    .order('sort_order', { ascending: true });

  const problems = (data ?? []) as Problem[];

  return (
    <>
      <h1 className="admin-page-title">Problemas del catálogo</h1>
      <p className="admin-page-lead">
        Los chips que aparecen en la sección filtrable. El id (slug) es la clave
        técnica y no debería cambiar para no romper asociaciones existentes.
      </p>

      <div style={{ marginBottom: '24px' }}>
        <Link href="/admin/catalog" className="btn-secondary">
          ← Volver al catálogo
        </Link>
      </div>

      {error ? (
        <div className="alert alert-error">
          No he podido leer Supabase: {error.message}
        </div>
      ) : null}

      <div className="admin-card" style={{ padding: 24, marginBottom: 32 }}>
        <h3 style={{ marginBottom: 16 }}>Nuevo problema</h3>
        <form action={createProblemForm}>
          <div className="form-row split">
            <div className="field">
              <label htmlFor="new-id">Id (slug, opcional)</label>
              <input
                id="new-id"
                name="id"
                type="text"
                placeholder="se genera del label"
              />
            </div>
            <div className="field">
              <label htmlFor="new-label">Label visible</label>
              <input
                id="new-label"
                name="label"
                type="text"
                required
                placeholder="Ej: Postoperatorio"
              />
            </div>
          </div>
          <div className="form-row split">
            <div className="field">
              <label htmlFor="new-sort">Orden</label>
              <input
                id="new-sort"
                name="sort_order"
                type="number"
                defaultValue={0}
              />
            </div>
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '14px',
                marginTop: '28px',
              }}
            >
              <input type="checkbox" name="active" defaultChecked />
              Activo
            </label>
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: 8 }}>
            Crear problema
          </button>
        </form>
      </div>

      {problems.length === 0 ? (
        <div className="admin-empty">
          <p>Sin problemas todavía.</p>
        </div>
      ) : (
        <div>
          {problems.map((p) => (
            <div key={p.id} className="admin-card">
              <form action={updateProblemForm}>
                <input type="hidden" name="id" value={p.id} />
                <div className="form-row split">
                  <div className="field">
                    <label>Id</label>
                    <input type="text" value={p.id} disabled />
                  </div>
                  <div className="field">
                    <label htmlFor={`label-${p.id}`}>Label</label>
                    <input
                      id={`label-${p.id}`}
                      name="label"
                      type="text"
                      required
                      defaultValue={p.label}
                    />
                  </div>
                </div>
                <div className="form-row split">
                  <div className="field">
                    <label htmlFor={`sort-${p.id}`}>Orden</label>
                    <input
                      id={`sort-${p.id}`}
                      name="sort_order"
                      type="number"
                      defaultValue={p.sort_order}
                    />
                  </div>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '14px',
                      marginTop: '28px',
                    }}
                  >
                    <input
                      type="checkbox"
                      name="active"
                      defaultChecked={p.active}
                    />
                    Activo
                  </label>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <button type="submit" className="btn-secondary">
                    Guardar
                  </button>
                </div>
              </form>
              <ConfirmForm
                action={deleteProblem}
                message="¿Borrar este problema?"
                hiddenId={p.id}
                style={{ marginTop: 12 }}
              >
                <button type="submit" className="btn-danger">
                  Borrar
                </button>
              </ConfirmForm>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
