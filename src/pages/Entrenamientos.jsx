import { useState } from 'react';
import { useEntrenamientos } from '../hooks/useEntrenamientos';
import { Spinner } from '../components/atoms/Spinner';
import { ErrorMessage } from '../components/atoms/ErrorMessage';
import { Button } from '../components/atoms/Button';
import { WorkoutFilterBar } from '../components/molecules/WorkoutFilterBar';
import { WorkoutCard } from '../components/organisms/WorkoutCard';
import { WorkoutForm } from '../components/organisms/WorkoutForm';

export function Entrenamientos() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const {
    entrenamientosFiltrados,
    categorias,
    cargando,
    guardando,
    error,
    busqueda,
    categoriaSeleccionada,
    setBusqueda,
    setCategoriaSeleccionada,
    agregarEntrenamiento,
  } = useEntrenamientos();

  const handleRegistrar = async (nuevoPlan) => {
    await agregarEntrenamiento(nuevoPlan);
    setMostrarFormulario(false);
  };

  if (cargando) return <Spinner mensaje="Cargando entrenamientos desde API REST..." />;
  if (error) return <ErrorMessage mensaje={error} />;

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Entrenamientos disponibles</h1>
          <p className="mt-1 text-sm text-slate-600">
            Elige un plan para revisar sus ejercicios o registra una rutina personalizada.
          </p>
        </div>
        <Button onClick={() => setMostrarFormulario((prev) => !prev)}>
          {mostrarFormulario ? 'Ocultar formulario' : 'Registrar nuevo plan'}
        </Button>
      </div>

      {mostrarFormulario && (
        <WorkoutForm onRegistrar={handleRegistrar} guardando={guardando} />
      )}

      <WorkoutFilterBar
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        categorias={categorias}
        categoriaSeleccionada={categoriaSeleccionada}
        onCategoriaChange={setCategoriaSeleccionada}
      />

      {entrenamientosFiltrados.length === 0 ? (
        <p
          data-testid="sin-resultados"
          className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500"
        >
          No encontramos entrenamientos que coincidan con tu búsqueda.
        </p>
      ) : (
        <div
          data-testid="lista-entrenamientos"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {entrenamientosFiltrados.map((entrenamiento) => (
            <WorkoutCard key={entrenamiento.id} entrenamiento={entrenamiento} />
          ))}
        </div>
      )}
    </section>
  );
}
