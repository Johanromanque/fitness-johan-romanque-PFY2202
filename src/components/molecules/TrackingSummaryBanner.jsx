import { Button } from '../atoms/Button';
import { formatearCalorias } from '../../utils/formatters';

export function TrackingSummaryBanner({
  completados,
  total,
  porcentaje,
  calorias,
  sesionRegistrada,
  onRegistrarSesion,
  onReiniciar,
}) {
  return (
    <aside
      data-testid="banner-seguimiento"
      className="sticky bottom-4 z-20 rounded-2xl border border-sky-200 bg-slate-900 p-4 text-white shadow-xl"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-400">
            Seguimiento de tu sesión
          </p>
          <p data-testid="progreso-texto">
            Progreso: <span className="font-bold text-white">{completados} de {total}</span> ejercicios ({porcentaje}%)
          </p>
          {sesionRegistrada && (
            <p data-testid="estado-sesion-completada" className="font-semibold text-emerald-400">
              Sesión completada · {formatearCalorias(calorias)} registradas
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variante={sesionRegistrada ? 'selected' : 'primary'}
            onClick={onRegistrarSesion}
            disabled={sesionRegistrada}
          >
            {sesionRegistrada ? 'Entrenamiento completado' : 'Completar entrenamiento'}
          </Button>
          {(completados > 0 || sesionRegistrada) && (
            <Button variante="secondary" onClick={onReiniciar}>
              Reiniciar
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}
