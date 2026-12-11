import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExerciseItem } from './ExerciseItem';

describe('Componente ExerciseItem', () => {
  const ejercicio = {
    id: 'ej-1',
    nombre: 'Jumping Jacks',
    series: 4,
    repeticiones: '45 seg',
    descanso: '20 seg',
  };

  test('muestra el ejercicio pendiente y ejecuta onAlternar al marcarlo hecho', async () => {
    const user = userEvent.setup();
    const onAlternar = jest.fn();

    render(
      <ExerciseItem ejercicio={ejercicio} completado={false} onAlternar={onAlternar} />
    );

    expect(screen.getByText('Jumping Jacks')).toBeInTheDocument();
    expect(screen.getByText('Pendiente')).toBeInTheDocument();
    expect(screen.getByText(/4 series · 45 seg · Descanso: 20 seg/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Marcar hecho' }));

    expect(onAlternar).toHaveBeenCalledTimes(1);
    expect(onAlternar).toHaveBeenCalledWith('ej-1');
  });

  test('muestra estado completado cuando la prop completado es true', () => {
    render(
      <ExerciseItem ejercicio={ejercicio} completado={true} onAlternar={jest.fn()} />
    );

    expect(screen.getByText('Completado')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Desmarcar' })).toBeInTheDocument();
  });
});
