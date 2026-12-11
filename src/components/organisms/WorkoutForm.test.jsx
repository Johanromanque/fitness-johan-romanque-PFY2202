import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WorkoutForm } from './WorkoutForm';

describe('Componente WorkoutForm', () => {
  test('valida que el título no esté vacío antes de enviar', async () => {
    const user = userEvent.setup();
    const onRegistrar = jest.fn();

    render(<WorkoutForm onRegistrar={onRegistrar} guardando={false} />);

    await user.click(screen.getByRole('button', { name: 'Guardar entrenamiento' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Ingresa un título válido y una duración mayor a 0 minutos.'
    );
    expect(onRegistrar).not.toHaveBeenCalled();
  });

  test('envía los datos correctamente y limpia el formulario tras guardar', async () => {
    const user = userEvent.setup();
    const onRegistrar = jest.fn().mockResolvedValue({});

    render(<WorkoutForm onRegistrar={onRegistrar} guardando={false} />);

    const inputTitulo = screen.getByTestId('input-titulo');
    const inputDuracion = screen.getByTestId('input-duracion');

    await user.type(inputTitulo, 'Full Body Express');
    await user.clear(inputDuracion);
    await user.type(inputDuracion, '40');
    await user.selectOptions(screen.getByTestId('select-categoria'), 'Fuerza');
    await user.selectOptions(screen.getByTestId('select-nivel'), 'Intermedio');
    await user.type(screen.getByTestId('input-descripcion'), 'Sesión intensa de fuerza.');

    await user.click(screen.getByRole('button', { name: 'Guardar entrenamiento' }));

    expect(onRegistrar).toHaveBeenCalledWith({
      titulo: 'Full Body Express',
      duracion: 40,
      categoria: 'Fuerza',
      nivel: 'Intermedio',
      descripcion: 'Sesión intensa de fuerza.',
    });
    expect(inputTitulo).toHaveValue('');
  });

  test('muestra alerta si el registro falla con un error', async () => {
    const user = userEvent.setup();
    const onRegistrar = jest.fn().mockRejectedValue(new Error('Fallo en el servidor'));

    render(<WorkoutForm onRegistrar={onRegistrar} guardando={false} />);

    await user.type(screen.getByTestId('input-titulo'), 'Plan con error');
    await user.click(screen.getByRole('button', { name: 'Guardar entrenamiento' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo en el servidor');
  });
});
