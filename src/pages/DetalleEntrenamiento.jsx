import { Link, useParams } from 'react-router';
import { useDetalleEntrenamiento } from '../hooks/useDetalleEntrenamiento';
import { Spinner } from '../components/atoms/Spinner';
import { ErrorMessage } from '../components/atoms/ErrorMessage';
import { Badge } from '../components/atoms/Badge';
import { ExerciseItem } from '../components/organisms/ExerciseItem';
import { TrackingSummaryBanner } from '../components/molecules/TrackingSummaryBanner';
import { formatearCalorias, formatearDuracion } from '../utils/formatters';

export function DetalleEntrenamiento() {
  const { entrenamientoId } = useParams();
  const {
    detalle,
    loading,
    error,
    ejerciciosCompletados,
    porcentajeProgreso,
    sesionRegistrada,
    alternarEjercicio,
    registrarSesion,
    reiniciarSeguimiento,
  } = useDetalleEntrenamiento(entrenamientoId);

  if (loading) return <Spinner mensaje="Consultando detalle del entrenamiento vía GraphQL..." />;

  if (error || !detalle) {
    return (
      <ErrorMessage
        titulo="Entrenamiento no encontrado"
        mensaje={error || 'No hay información disponible para este entrenamiento.'}
        accion={
          <Link
            to="/entrenamientos"
            className="inline-block rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Volver a entrenamientos
          </Link>
        }
      />
    );
  }

  return (
    <section className="space-y-8">
      <Link
        to="/entrenamientos"
        className="inline-flex text-sm font-semibold text-sky-700 hover:underline"
      >
        ← Volver a todos los entrenamientos
      </Link>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid md:grid-cols-2">
        <img
          src={detalle.imagen}
          alt={detalle.titulo}
          className="h-64 w-full object-cover md:h-full"
        />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge variante="sky">{detalle.categoria}</Badge>
            <Badge variante="neutral">{detalle.nivel}</Badge>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900">{detalle.titulo}</h1>
          <p className="mt-3 text-sm text-slate-600">{detalle.descripcion}</p>
          <p className="mt-3 text-sm font-medium text-slate-800">
            Objetivo: <span className="font-normal text-slate-600">{detalle.objetivo}</span>
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-4">
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-400">Duración</dt>
              <dd data-testid="detalle-duracion" className="text-xl font-extrabold text-slate-900">
                {formatearDuracion(detalle.duracion)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-400">Calorías estimadas</dt>
              <dd data-testid="detalle-calorias" className="text-xl font-extrabold text-emerald-600">
                {formatearCalorias(detalle.caloriasQuemadas)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Ejercicios del plan</h2>
          <span className="text-sm font-semibold text-sky-700">{porcentajeProgreso}% completado</span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-emerald-500 transition-all"
            style={{ width: `${porcentajeProgreso}%` }}
          />
        </div>

        <div data-testid="lista-ejercicios" className="space-y-3">
          {detalle.ejercicios.map((ejercicio) => (
            <ExerciseItem
              key={ejercicio.id}
              ejercicio={ejercicio}
              completado={ejerciciosCompletados.includes(ejercicio.id)}
              onAlternar={alternarEjercicio}
            />
          ))}
        </div>
      </div>

      <TrackingSummaryBanner
        completados={ejerciciosCompletados.length}
        total={detalle.ejercicios.length}
        porcentaje={porcentajeProgreso}
        calorias={detalle.caloriasQuemadas}
        sesionRegistrada={sesionRegistrada}
        onRegistrarSesion={registrarSesion}
        onReiniciar={reiniciarSeguimiento}
      />
    </section>
  );
}
