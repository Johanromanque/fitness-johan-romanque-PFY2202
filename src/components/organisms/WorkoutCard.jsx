import { Link } from 'react-router';
import { Badge } from '../atoms/Badge';
import { formatearDuracion } from '../../utils/formatters';

const VARIANTE_CATEGORIA = {
  Cardio: 'danger',
  Fuerza: 'sky',
  HIIT: 'amber',
  Flexibilidad: 'success',
};

export function WorkoutCard({ entrenamiento }) {
  return (
    <article
      data-testid={`workout-card-${entrenamiento.id}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <img
        src={entrenamiento.imagen}
        alt={entrenamiento.titulo}
        className="h-44 w-full object-cover"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <Badge variante={VARIANTE_CATEGORIA[entrenamiento.categoria] || 'neutral'}>
            {entrenamiento.categoria}
          </Badge>
          <Badge variante="neutral">{formatearDuracion(entrenamiento.duracion)}</Badge>
        </div>

        <h3 className="mt-3 text-xl font-bold text-slate-900">{entrenamiento.titulo}</h3>
        <p className="mt-1 text-xs font-medium text-slate-500">Nivel: {entrenamiento.nivel}</p>
        <p className="mt-2 text-sm text-slate-600">{entrenamiento.descripcion}</p>

        <div className="mt-auto pt-5">
          <Link
            to={`/entrenamientos/${entrenamiento.id}`}
            data-testid={`ver-detalle-${entrenamiento.id}`}
            className="block w-full rounded-lg bg-sky-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Ver detalle y ejercicios
          </Link>
        </div>
      </div>
    </article>
  );
}
