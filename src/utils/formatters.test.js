import {
  calcularPorcentajeProgreso,
  formatearCalorias,
  formatearDuracion,
} from './formatters';

describe('Utilidades de formato (formatters)', () => {
  test('formatea duraciones menores y mayores a una hora correctamente', () => {
    expect(formatearDuracion(30)).toBe('30 min');
    expect(formatearDuracion(60)).toBe('1 h');
    expect(formatearDuracion(95)).toBe('1 h 35 min');
  });

  test('formatea las calorías con sufijo kcal', () => {
    expect(formatearCalorias(380)).toBe('380 kcal');
    expect(formatearCalorias(1200)).toMatch(/1\.200 kcal/);
  });

  test('calcula el porcentaje de progreso y retorna 0 si no hay ejercicios', () => {
    expect(calcularPorcentajeProgreso(2, 4)).toBe(50);
    expect(calcularPorcentajeProgreso(4, 4)).toBe(100);
    expect(calcularPorcentajeProgreso(0, 0)).toBe(0);
  });
});
