import { REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';

export async function obtenerEntrenamientos() {
  const response = await fetch(REST_ENTRENAMIENTOS_ENDPOINT);

  if (!response.ok) {
    throw new Error(`Error al obtener los entrenamientos (HTTP ${response.status})`);
  }

  return response.json();
}

export async function registrarEntrenamiento(nuevoPlan) {
  const response = await fetch(REST_ENTRENAMIENTOS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nuevoPlan),
  });

  if (!response.ok) {
    throw new Error(`Error al registrar el entrenamiento (HTTP ${response.status})`);
  }

  return response.json();
}
