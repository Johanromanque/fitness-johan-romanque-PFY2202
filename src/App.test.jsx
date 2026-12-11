import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApolloProvider } from '@apollo/client/react';
import { crearApolloClientPrueba } from './test/renderWithProviders';
import { apolloClient } from './graphql/client';
import App from './App';

describe('Flujo de integración completo (App)', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  test('navega desde Inicio al catálogo REST y luego al detalle GraphQL', async () => {
    const user = userEvent.setup();
    const client = crearApolloClientPrueba();

    expect(apolloClient).toBeDefined();

    render(
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    );

    // Portada inicial.
    expect(
      screen.getByRole('heading', {
        name: /registra tus rutinas y controla tu progreso diario/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByTestId('cta-ver-entrenamientos'));

    // Catálogo cargado desde REST.
    const tituloFuerza = await screen.findByRole('heading', {
      name: 'Fuerza Tren Superior',
    });
    const tarjeta = tituloFuerza.closest('article');
    await user.click(within(tarjeta).getByRole('link', { name: 'Ver detalle y ejercicios' }));

    // Detalle cargado desde GraphQL.
    expect(
      await screen.findByRole('heading', { name: 'Ejercicios del plan' })
    ).toBeInTheDocument();
    expect(screen.getByText('Press de banca con mancuernas')).toBeInTheDocument();
    expect(screen.getByTestId('detalle-calorias')).toHaveTextContent('310 kcal');
  });

  test('muestra la página 404 ante rutas desconocidas', () => {
    window.location.hash = '#/ruta-no-valida';
    const client = crearApolloClientPrueba();

    render(
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    );

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute('href', '#/');
  });
});
