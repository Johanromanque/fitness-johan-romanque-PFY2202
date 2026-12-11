import { http, HttpResponse } from 'msw';
import { server } from '../test/setup';
import { REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';
import {
  obtenerEntrenamientos,
  registrarEntrenamiento,
} from './entrenamientosService';

describe('Servicio REST de entrenamientos (entrenamientosService)', () => {
  test('obtiene el catálogo de entrenamientos desde el endpoint REST mockeado', async () => {
    const entrenamientos = await obtenerEntrenamientos();

    expect(entrenamientos).toHaveLength(5);
    expect(entrenamientos[0]).toMatchObject({
      id: 'cardio-hiit-express',
      titulo: 'Cardio HIIT Express',
      categoria: 'Cardio',
    });
  });

  test('lanza un error descriptivo cuando falla la obtención de entrenamientos', async () => {
    server.use(
      http.get(REST_ENTRENAMIENTOS_ENDPOINT, () =>
        HttpResponse.json({ message: 'Error interno' }, { status: 500 })
      )
    );

    await expect(obtenerEntrenamientos()).rejects.toThrow(
      'Error al obtener los entrenamientos (HTTP 500)'
    );
  });

  test('registra un nuevo plan mediante POST y retorna el elemento creado', async () => {
    const nuevo = await registrarEntrenamiento({
      titulo: 'Cardio Matutino',
      duracion: 25,
      categoria: 'Cardio',
      nivel: 'Principiante',
      descripcion: 'Trote suave y movilidad.',
    });

    expect(nuevo).toMatchObject({
      titulo: 'Cardio Matutino',
      duracion: 25,
      categoria: 'Cardio',
    });
    expect(nuevo.id).toBeTruthy();
  });

  test('lanza error cuando el registro POST responde con estado fallido', async () => {
    server.use(
      http.post(REST_ENTRENAMIENTOS_ENDPOINT, () =>
        HttpResponse.json({ message: 'No autorizado' }, { status: 400 })
      )
    );

    await expect(
      registrarEntrenamiento({ titulo: 'Plan fallido', duracion: 20, categoria: 'Fuerza' })
    ).rejects.toThrow('Error al registrar el entrenamiento (HTTP 400)');
  });
});
