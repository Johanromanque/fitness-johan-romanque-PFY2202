export function formatearDuracion(minutos) {
  if (minutos < 60) {
    return `${minutos} min`;
  }
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto > 0 ? `${horas} h ${resto} min` : `${horas} h`;
}

export function formatearCalorias(calorias) {
  return `${new Intl.NumberFormat('es-CL').format(calorias)} kcal`;
}

export function calcularPorcentajeProgreso(completados, total) {
  if (total <= 0) {
    return 0;
  }
  return Math.round((completados / total) * 100);
}
