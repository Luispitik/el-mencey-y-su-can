import { redirect } from 'next/navigation';

// Modo "coming soon": el blog redirige a la home mientras la web esta en construccion.
export default function BlogIndexRedirect(): never {
  redirect('/');
}
