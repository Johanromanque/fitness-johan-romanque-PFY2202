import { gql } from '@apollo/client';

export const GET_DETALLE_ENTRENAMIENTO = gql`
  query GetDetalleEntrenamiento($entrenamientoId: ID!) {
    detalleEntrenamiento(entrenamientoId: $entrenamientoId) {
      id
      titulo
      duracion
      categoria
      nivel
      descripcion
      imagen
      caloriasQuemadas
      objetivo
      ejercicios {
        id
        nombre
        series
        repeticiones
        descanso
      }
    }
  }
`;
