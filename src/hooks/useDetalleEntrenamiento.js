import { useMemo, useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_DETALLE_ENTRENAMIENTO } from '../graphql/operaciones';
import { calcularPorcentajeProgreso } from '../utils/formatters';

export function useDetalleEntrenamiento(entrenamientoId) {
  const [ejerciciosCompletados, setEjerciciosCompletados] = useState([]);
  const [sesionRegistrada, setSesionRegistrada] = useState(false);

  const { data, loading, error } = useQuery(GET_DETALLE_ENTRENAMIENTO, {
    variables: { entrenamientoId },
    skip: !entrenamientoId,
  });

  const detalle = data?.detalleEntrenamiento ?? null;

  const totalEjercicios = detalle?.ejercicios?.length ?? 0;

  const porcentajeProgreso = useMemo(
    () => calcularPorcentajeProgreso(ejerciciosCompletados.length, totalEjercicios),
    [ejerciciosCompletados.length, totalEjercicios]
  );

  const alternarEjercicio = (ejercicioId) => {
    setEjerciciosCompletados((actuales) =>
      actuales.includes(ejercicioId)
        ? actuales.filter((id) => id !== ejercicioId)
        : [...actuales, ejercicioId]
    );
  };

  const registrarSesion = () => {
    if (!detalle) return;
    setEjerciciosCompletados(detalle.ejercicios.map((ej) => ej.id));
    setSesionRegistrada(true);
  };

  const reiniciarSeguimiento = () => {
    setEjerciciosCompletados([]);
    setSesionRegistrada(false);
  };

  return {
    detalle,
    loading,
    error: error?.message ?? null,
    ejerciciosCompletados,
    porcentajeProgreso,
    sesionRegistrada,
    alternarEjercicio,
    registrarSesion,
    reiniciarSeguimiento,
  };
}
