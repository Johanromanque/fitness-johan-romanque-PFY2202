import { useEffect, useMemo, useState } from 'react';
import { obtenerEntrenamientos, registrarEntrenamiento } from '../services/entrenamientosService';

export function useEntrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    let activo = true;

    async function cargar() {
      try {
        setCargando(true);
        setError(null);
        const data = await obtenerEntrenamientos();
        if (activo) {
          setEntrenamientos(data);
        }
      } catch (err) {
        if (activo) {
          setError(err.message || 'No se pudieron cargar los entrenamientos.');
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargar();

    return () => {
      activo = false;
    };
  }, []);

  const categorias = useMemo(() => {
    const unicas = Array.from(new Set(entrenamientos.map((item) => item.categoria)));
    return ['Todas', ...unicas];
  }, [entrenamientos]);

  const entrenamientosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return entrenamientos.filter((item) => {
      const coincideCategoria =
        categoriaSeleccionada === 'Todas' || item.categoria === categoriaSeleccionada;
      const coincideTexto =
        !termino ||
        item.titulo.toLowerCase().includes(termino) ||
        item.categoria.toLowerCase().includes(termino) ||
        item.descripcion.toLowerCase().includes(termino);
      return coincideCategoria && coincideTexto;
    });
  }, [entrenamientos, busqueda, categoriaSeleccionada]);

  const agregarEntrenamiento = async (nuevoPlan) => {
    setGuardando(true);
    try {
      const creado = await registrarEntrenamiento(nuevoPlan);
      setEntrenamientos((prev) => [creado, ...prev]);
      return creado;
    } finally {
      setGuardando(false);
    }
  };

  return {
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
  };
}
