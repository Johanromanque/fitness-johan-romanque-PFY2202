const entrenamientosBase = [
  {
    id: 'cardio-hiit-express',
    titulo: 'Cardio HIIT Express',
    duracion: 30,
    categoria: 'Cardio',
    nivel: 'Intermedio',
    descripcion: 'Circuito cardiovascular por intervalos de alta intensidad para mejorar la resistencia.',
    imagen: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'fuerza-tren-superior',
    titulo: 'Fuerza Tren Superior',
    duracion: 45,
    categoria: 'Fuerza',
    nivel: 'Intermedio',
    descripcion: 'Rutina enfocada en pecho, espalda, hombros y brazos con sobrecarga progresiva.',
    imagen: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'fuerza-piernas-gluteos',
    titulo: 'Fuerza Piernas y Glúteos',
    duracion: 50,
    categoria: 'Fuerza',
    nivel: 'Avanzado',
    descripcion: 'Sesión compuesta de tren inferior para desarrollar potencia y estabilidad.',
    imagen: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'movilidad-flexibilidad',
    titulo: 'Movilidad y Flexibilidad Total',
    duracion: 25,
    categoria: 'Flexibilidad',
    nivel: 'Principiante',
    descripcion: 'Estiramientos guiados para aliviar tensión muscular y mejorar el rango articular.',
    imagen: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'core-metabolico',
    titulo: 'Core y Circuito Metabólico',
    duracion: 35,
    categoria: 'HIIT',
    nivel: 'Intermedio',
    descripcion: 'Trabajo abdominal combinado con bloques metabólicos para activar todo el cuerpo.',
    imagen: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
  },
];

const detallesBase = {
  'cardio-hiit-express': {
    caloriasQuemadas: 380,
    objetivo: 'Mejorar capacidad aeróbica y quemar calorías en poco tiempo.',
    ejercicios: [
      { id: 'ej-1', nombre: 'Jumping Jacks', series: 4, repeticiones: '45 seg', descanso: '20 seg' },
      { id: 'ej-2', nombre: 'Burpees controlados', series: 4, repeticiones: '12 reps', descanso: '30 seg' },
      { id: 'ej-3', nombre: 'Mountain Climbers', series: 4, repeticiones: '30 seg', descanso: '20 seg' },
      { id: 'ej-4', nombre: 'Skipping rodillas altas', series: 3, repeticiones: '40 seg', descanso: '25 seg' },
    ],
  },
  'fuerza-tren-superior': {
    caloriasQuemadas: 310,
    objetivo: 'Ganar fuerza e hipertrofia en pectorales, dorsales y hombros.',
    ejercicios: [
      { id: 'ej-5', nombre: 'Press de banca con mancuernas', series: 4, repeticiones: '10 reps', descanso: '90 seg' },
      { id: 'ej-6', nombre: 'Remo unilateral con mancuerna', series: 4, repeticiones: '12 reps', descanso: '60 seg' },
      { id: 'ej-7', nombre: 'Press militar de pie', series: 3, repeticiones: '10 reps', descanso: '75 seg' },
      { id: 'ej-8', nombre: 'Flexiones de brazos', series: 3, repeticiones: '15 reps', descanso: '60 seg' },
    ],
  },
  'fuerza-piernas-gluteos': {
    caloriasQuemadas: 440,
    objetivo: 'Fortalecer cuádriceps, isquiotibiales y glúteos.',
    ejercicios: [
      { id: 'ej-9', nombre: 'Sentadilla trasera', series: 4, repeticiones: '8 reps', descanso: '90 seg' },
      { id: 'ej-10', nombre: 'Peso muerto rumano', series: 4, repeticiones: '10 reps', descanso: '90 seg' },
      { id: 'ej-11', nombre: 'Zancadas caminando', series: 3, repeticiones: '12 reps', descanso: '60 seg' },
      { id: 'ej-12', nombre: 'Hip Thrust', series: 4, repeticiones: '12 reps', descanso: '75 seg' },
    ],
  },
  'movilidad-flexibilidad': {
    caloriasQuemadas: 120,
    objetivo: 'Recuperación activa, postura y movilidad de cadera y columna.',
    ejercicios: [
      { id: 'ej-13', nombre: 'Gato-camello torácico', series: 3, repeticiones: '10 reps', descanso: '20 seg' },
      { id: 'ej-14', nombre: 'Estiramiento de flexores de cadera', series: 3, repeticiones: '40 seg', descanso: '15 seg' },
      { id: 'ej-15', nombre: 'Rotaciones de hombro con banda', series: 3, repeticiones: '12 reps', descanso: '20 seg' },
    ],
  },
  'core-metabolico': {
    caloriasQuemadas: 350,
    objetivo: 'Estabilidad central y resistencia muscular sostenida.',
    ejercicios: [
      { id: 'ej-16', nombre: 'Plancha frontal', series: 4, repeticiones: '45 seg', descanso: '30 seg' },
      { id: 'ej-17', nombre: 'Russian Twists', series: 3, repeticiones: '20 reps', descanso: '30 seg' },
      { id: 'ej-18', nombre: 'Kettlebell Swings', series: 4, repeticiones: '15 reps', descanso: '45 seg' },
    ],
  },
};

export let entrenamientosMock = entrenamientosBase.map((item) => ({ ...item }));
export let detallesPorEntrenamientoMock = structuredClone(detallesBase);

export function resetEntrenamientosMock() {
  entrenamientosMock = entrenamientosBase.map((item) => ({ ...item }));
  detallesPorEntrenamientoMock = structuredClone(detallesBase);
}
