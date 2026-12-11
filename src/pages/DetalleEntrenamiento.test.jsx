import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router';
import { renderWithProviders } from '../test/renderWithProviders';
import { DetalleEntrenamiento } from './DetalleEntrenamiento';

function renderDetalle(entrenamientoId) {
  return renderWithProviders(
    <Routes>
      <Route path="/entrenamientos/:entrenamientoId" element={<DetalleEntrenamiento />} />
    </Routes>,
    { initialEntries: [`/entrenamientos/${entrenamientoId}`] }
  );
}

describe('Página DetalleEntrenamiento (GraphQL + seguimiento)', () => {
  test('carga ejercicios y calorías vía GraphQL, permite marcar progreso y completar la sesión', async () => {
    const user = userEvent.setup();
    renderDetalle('cardio-hiit-express');

    // Verifica estado de carga GraphQL.
    expect(
      screen.getByText('Consultando detalle del entrenamiento vía GraphQL...')
    ).toBeInTheDocument();

    // Verifica datos cargados desde GraphQL.
    expect(
      await screen.findByRole('heading', { name: 'Cardio HIIT Express' })
    ).toBeInTheDocument();
    expect(screen.getByTestId('detalle-duracion')).toHaveTextContent('30 min');
    expect(screen.getByTestId('detalle-calorias')).toHaveTextContent('380 kcal');
    expect(screen.getByText('Jumping Jacks')).toBeInTheDocument();
    expect(screen.getByText('Burpees controlados')).toBeInTheDocument();

    // Marca y desmarca el primer ejercicio para validar el seguimiento parcial.
    const primerEjercicio = screen.getByTestId('ejercicio-ej-1');
    await user.click(within(primerEjercicio).getByRole('button', { name: 'Marcar hecho' }));
    expect(screen.getByTestId('progreso-texto')).toHaveTextContent('1 de 4 ejercicios (25%)');

    await user.click(within(primerEjercicio).getByRole('button', { name: 'Desmarcar' }));
    expect(screen.getByTestId('progreso-texto')).toHaveTextContent('0 de 4 ejercicios (0%)');

    // Completa toda la sesión desde el banner inferior.
    const banner = screen.getByTestId('banner-seguimiento');
    await user.click(within(banner).getByRole('button', { name: 'Completar entrenamiento' }));

    expect(screen.getByTestId('progreso-texto')).toHaveTextContent('4 de 4 ejercicios (100%)');
    expect(screen.getByTestId('estado-sesion-completada')).toHaveTextContent(
      'Sesión completada · 380 kcal registradas'
    );

    // Reinicia el seguimiento y comprueba que vuelve a 0%.
    await user.click(within(banner).getByRole('button', { name: 'Reiniciar' }));
    expect(screen.getByTestId('progreso-texto')).toHaveTextContent('0 de 4 ejercicios (0%)');
    expect(screen.queryByTestId('estado-sesion-completada')).not.toBeInTheDocument();
  });

  test('muestra pantalla de error cuando el entrenamiento no existe en GraphQL', async () => {
    renderDetalle('rutina-inexistente');

    expect(
      await screen.findByRole('heading', { name: 'Entrenamiento no encontrado' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/No se encontraron detalles para el entrenamiento "rutina-inexistente"/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Volver a entrenamientos' })
    ).toHaveAttribute('href', '/entrenamientos');
  });
});
