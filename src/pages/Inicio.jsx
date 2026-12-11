import { Link } from 'react-router';
import { Badge } from '../components/atoms/Badge';

export function Inicio() {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-sky-800 to-emerald-600 px-6 py-16 text-white shadow-lg sm:px-12">
      <Badge variante="amber">Seguimiento de Entrenamientos · REST + GraphQL</Badge>
      <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
        Registra tus rutinas y controla tu progreso diario
      </h1>
      <p className="mt-4 max-w-xl text-base text-sky-100 sm:text-lg">
        Explora planes de cardio, fuerza, HIIT y flexibilidad desde nuestra API REST y consulta
        ejercicios específicos, repeticiones y calorías quemadas mediante GraphQL.
      </p>
      <div className="mt-8">
        <Link
          to="/entrenamientos"
          data-testid="cta-ver-entrenamientos"
          className="inline-flex items-center rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow transition hover:bg-sky-50"
        >
          Ver entrenamientos disponibles
        </Link>
      </div>
    </section>
  );
}
