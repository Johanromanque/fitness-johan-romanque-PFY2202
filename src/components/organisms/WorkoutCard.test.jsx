import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { WorkoutCard } from './WorkoutCard';
import { entrenamientosMock } from '../../mocks/data';

describe('Componente WorkoutCard', () => {
  test('muestra título, categoría, duración, nivel y enlace al detalle', () => {
    const plan = entrenamientosMock[0];

    render(
      <MemoryRouter>
        <WorkoutCard entrenamiento={plan} />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Cardio HIIT Express' })).toBeInTheDocument();
    expect(screen.getByText('Cardio')).toBeInTheDocument();
    expect(screen.getByText('30 min')).toBeInTheDocument();
    expect(screen.getByText('Nivel: Intermedio')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Cardio HIIT Express' })).toHaveAttribute(
      'src',
      plan.imagen
    );
    expect(
      screen.getByRole('link', { name: 'Ver detalle y ejercicios' })
    ).toHaveAttribute('href', '/entrenamientos/cardio-hiit-express');
  });
});
