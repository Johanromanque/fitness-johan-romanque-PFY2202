import { useState } from 'react';
import { Button } from '../atoms/Button';

const CATEGORIAS = ['Cardio', 'Fuerza', 'HIIT', 'Flexibilidad'];
const NIVELES = ['Principiante', 'Intermedio', 'Avanzado'];

export function WorkoutForm({ onRegistrar, guardando }) {
  const [titulo, setTitulo] = useState('');
  const [duracion, setDuracion] = useState('30');
  const [categoria, setCategoria] = useState('Cardio');
  const [nivel, setNivel] = useState('Principiante');
  const [descripcion, setDescripcion] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensajeError('');

    if (!titulo.trim() || Number(duracion) <= 0) {
      setMensajeError('Ingresa un título válido y una duración mayor a 0 minutos.');
      return;
    }

    try {
      await onRegistrar({
        titulo: titulo.trim(),
        duracion: Number(duracion),
        categoria,
        nivel,
        descripcion: descripcion.trim(),
      });
      setTitulo('');
      setDuracion('30');
      setCategoria('Cardio');
      setNivel('Principiante');
      setDescripcion('');
    } catch (err) {
      setMensajeError(err.message || 'No se pudo registrar el entrenamiento.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="form-entrenamiento"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-lg font-bold text-slate-900">Registrar nuevo plan de entrenamiento</h2>

      {mensajeError && (
        <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
          {mensajeError}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Título del plan
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej: Circuito Full Body"
            data-testid="input-titulo"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Duración (minutos)
          <input
            type="number"
            min="1"
            value={duracion}
            onChange={(e) => setDuracion(e.target.value)}
            data-testid="input-duracion"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          />
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Categoría
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            data-testid="select-categoria"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          >
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Nivel
          <select
            value={nivel}
            onChange={(e) => setNivel(e.target.value)}
            data-testid="select-nivel"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
          >
            {NIVELES.map((niv) => (
              <option key={niv} value={niv}>
                {niv}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-slate-700">
        Descripción
        <textarea
          rows="2"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Objetivo o enfoque principal de la rutina..."
          data-testid="input-descripcion"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
        />
      </label>

      <div className="flex justify-end">
        <Button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar entrenamiento'}
        </Button>
      </div>
    </form>
  );
}
