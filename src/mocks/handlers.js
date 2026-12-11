import { http, graphql, HttpResponse, delay } from 'msw';
import { GRAPHQL_ENDPOINT, REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';
import { detallesPorEntrenamientoMock, entrenamientosMock } from './data';

const fitnessGraphql = graphql.link(GRAPHQL_ENDPOINT);

export const handlers = [
  // API REST Mock: Lista de entrenamientos disponibles.
  http.get(REST_ENTRENAMIENTOS_ENDPOINT, async () => {
    await delay(150);
    return HttpResponse.json(entrenamientosMock, { status: 200 });
  }),

  // API REST Mock: Registro de un nuevo plan de entrenamiento.
  http.post(REST_ENTRENAMIENTOS_ENDPOINT, async ({ request }) => {
    await delay(150);
    const body = await request.json();
    const id = `${body.titulo.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;

    const nuevoEntrenamiento = {
      id,
      titulo: body.titulo.trim(),
      duracion: Number(body.duracion),
      categoria: body.categoria,
      nivel: body.nivel || 'Principiante',
      descripcion: body.descripcion?.trim() || 'Plan personalizado registrado por el usuario.',
      imagen:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
    };

    entrenamientosMock.unshift(nuevoEntrenamiento);
    detallesPorEntrenamientoMock[id] = {
      caloriasQuemadas: Math.round(nuevoEntrenamiento.duracion * 8),
      objetivo: 'Plan personalizado creado para seguimiento semanal.',
      ejercicios: [
        { id: `${id}-1`, nombre: 'Calentamiento articular', series: 1, repeticiones: '5 min', descanso: '30 seg' },
        { id: `${id}-2`, nombre: 'Bloque principal del plan', series: 4, repeticiones: '12 reps', descanso: '60 seg' },
        { id: `${id}-3`, nombre: 'Vuelta a la calma', series: 1, repeticiones: '5 min', descanso: '0 seg' },
      ],
    };

    return HttpResponse.json(nuevoEntrenamiento, { status: 201 });
  }),

  // API GraphQL Mock: Detalles, ejercicios, repeticiones y calorías por entrenamiento.
  fitnessGraphql.query('GetDetalleEntrenamiento', async ({ variables }) => {
    await delay(150);
    const { entrenamientoId } = variables;

    const entrenamiento = entrenamientosMock.find((item) => item.id === entrenamientoId);
    const detalleExtra = detallesPorEntrenamientoMock[entrenamientoId];

    if (!entrenamiento || !detalleExtra) {
      return HttpResponse.json({
        errors: [
          {
            message: `No se encontraron detalles para el entrenamiento "${entrenamientoId}".`,
          },
        ],
      });
    }

    return HttpResponse.json({
      data: {
        detalleEntrenamiento: {
          ...entrenamiento,
          caloriasQuemadas: detalleExtra.caloriasQuemadas,
          objetivo: detalleExtra.objetivo,
          ejercicios: detalleExtra.ejercicios,
        },
      },
    });
  }),
];
