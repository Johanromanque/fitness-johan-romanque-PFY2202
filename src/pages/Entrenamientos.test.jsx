import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { http, HttpResponse } from 'msw';
import { server } from '../test/setup';
import { REST_ENTRENAMIENTOS_ENDPOINT } from '../graphql/endpoint';
import { Entrenamientos } from './Entrenamientos';

describe('Página Entrenamientos (API REST + filtros + registro)', () => {
  test('carga entrenamientos desde REST, filtra por categoría/texto y registra un nuevo plan', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Entrenamientos />
      </MemoryRouter>
    );

    // Verifica estado de carga inicial.
    expect(
      screen.getByText('Cargando entrenamientos desde API REST...')
    ).toBeInTheDocument();

    // Espera respuesta mockeada de MSW.
    expect(
      await screen.findByRole('heading', { name: 'Cardio HIIT Express' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Fuerza Tren Superior' })).toBeInTheDocument();

    // Filtra por categoría Fuerza.
    await user.click(screen.getByTestId('filtro-fuerza'));
    expect(screen.getByRole('heading', { name: 'Fuerza Tren Superior' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Fuerza Piernas y Glúteos' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Cardio HIIT Express' })).not.toBeInTheDocument();

    // Vuelve a Todas y filtra por texto.
    await user.click(screen.getByTestId('filtro-todas'));
    const inputBusqueda = screen.getByTestId('input-busqueda');
    await user.type(inputBusqueda, 'Movilidad');
    expect(
      screen.getByRole('heading', { name: 'Movilidad y Flexibilidad Total' })
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Fuerza Tren Superior' })).not.toBeInTheDocument();

    // Búsqueda sin coincidencias.
    await user.clear(inputBusqueda);
    await user.type(inputBusqueda, 'Natación olímpica');
    expect(screen.getByTestId('sin-resultados')).toBeInTheDocument();

    // Limpia búsqueda y registra un nuevo entrenamiento mediante el formulario.
    await user.clear(inputBusqueda);
    await user.click(screen.getByRole('button', { name: 'Registrar nuevo plan' }));
    await user.type(screen.getByTestId('input-titulo'), 'Circuito Potencia');
    await user.clear(screen.getByTestId('input-duracion'));
    await user.type(screen.getByTestId('input-duracion'), '40');
    await user.selectOptions(screen.getByTestId('select-categoria'), 'HIIT');
    await user.click(screen.getByRole('button', { name: 'Guardar entrenamiento' }));

    expect(
      await screen.findByRole('heading', { name: 'Circuito Potencia' })
    ).toBeInTheDocument();
  });

  test('muestra mensaje de error cuando falla la API REST', async () => {
    server.use(
      http.get(REST_ENTRENAMIENTOS_ENDPOINT, () =>
        HttpResponse.json({ error: 'Fallo' }, { status: 500 })
      )
    );

    render(
      <MemoryRouter>
        <Entrenamientos />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('heading', { name: 'Ocurrió un problema' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Error al obtener los entrenamientos \(HTTP 500\)/i)
    ).toBeInTheDocument();
  });
});
