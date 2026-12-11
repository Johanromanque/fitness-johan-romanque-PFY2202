import { Badge } from '../atoms/Badge';
import { Button } from '../atoms/Button';

export function ExerciseItem({ ejercicio, completado, onAlternar }) {
  return (
    <article
      data-testid={`ejercicio-${ejercicio.id}`}
      className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 transition sm:flex-row sm:items-center ${
        completado
          ? 'border-emerald-400 bg-emerald-50/50'
          : 'border-slate-200 bg-white'
      }`}
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-bold text-slate-900">{ejercicio.nombre}</h3>
          <Badge variante={completado ? 'success' : 'neutral'}>
            {completado ? 'Completado' : 'Pendiente'}
          </Badge>
        </div>
        <p className="text-sm text-slate-600">
          {ejercicio.series} series · {ejercicio.repeticiones} · Descanso: {ejercicio.descanso}
        </p>
      </div>

      <Button
        variante={completado ? 'selected' : 'primary'}
        onClick={() => onAlternar(ejercicio.id)}
      >
        {completado ? 'Desmarcar' : 'Marcar hecho'}
      </Button>
    </article>
  );
}
