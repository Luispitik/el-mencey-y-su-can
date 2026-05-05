import { redirect } from 'next/navigation';

// Modo "coming soon": detalle de post redirige a la home mientras la web esta en construccion.
export default function BlogPostRedirect(): never {
  redirect('/');
}
