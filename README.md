# FitTrack Pro – Seguimiento de Entrenamientos

Aplicación web desarrollada con React para el registro, consulta y seguimiento de planes de entrenamiento. Proyecto correspondiente a la actividad sumativa de **Semana 8 – Desarrollo Frontend II (PFY2202)** de DUOC UC.

El objetivo del proyecto es implementar una aplicación frontend que permita gestionar rutinas de ejercicio, incorporando herramientas de calidad de código, pruebas unitarias, pruebas de integración y pruebas automatizadas End-to-End (E2E).

## Funcionalidades principales

### 1. Catálogo de entrenamientos (API REST Mock)

- Visualización de entrenamientos disponibles.
- Información de cada rutina: título, duración, categoría, nivel y descripción.
- Categorías: Cardio, Fuerza, HIIT y Flexibilidad.
- Búsqueda de entrenamientos por texto.
- Filtros por categoría.
- Mensaje informativo cuando no existen resultados.

### 2. Registro de nuevos entrenamientos (POST REST Mock)

- Formulario para registrar planes personalizados.
- Validación de campos obligatorios.
- Selección de categoría y nivel de dificultad.
- Incorporación automática de los nuevos planes al catálogo.

### 3. Detalle y seguimiento (API GraphQL Mock)

- Consulta de información detallada de cada entrenamiento.
- Visualización de ejercicios, series, repeticiones y tiempos de descanso.
- Información sobre calorías estimadas y objetivos de cada rutina.
- Seguimiento interactivo de ejercicios completados.
- Barra de progreso con porcentaje de avance.
- Registro y reinicio de sesiones de entrenamiento.

## Tecnologías utilizadas

- **React 19:** Desarrollo de interfaces y componentes reutilizables.
- **Vite:** Herramienta de desarrollo y construcción del proyecto.
- **JavaScript:** Lógica de la aplicación.
- **HTML5 y CSS:** Estructura y presentación.
- **Tailwind CSS v4:** Estilos y diseño responsivo.
- **React Router:** Navegación entre páginas.
- **Apollo Client y GraphQL:** Consulta de información detallada de los entrenamientos.
- **MSW v2:** Simulación de respuestas de las API REST y GraphQL.
- **ESLint:** Análisis estático y verificación de calidad del código.

## Calidad de código y pruebas

### 1. Pruebas unitarias y de integración

Se implementaron pruebas utilizando **Jest** y **React Testing Library (RTL)** para verificar el funcionamiento de los componentes, sus interacciones y los principales flujos de la aplicación.

Se consideran pruebas para:

- Visualización de tarjetas de entrenamiento.
- Interacción con los ejercicios.
- Validación y envío del formulario.
- Manejo de errores.
- Navegación entre páginas.
- Integración de los datos provenientes de REST y GraphQL.

### 2. Simulación de servicios con MSW

Se utilizó **Mock Service Worker (MSW v2)** para interceptar las solicitudes HTTP y simular las respuestas del backend, sin depender de un servidor externo.

Se configuraron los siguientes servicios:

- **GET:** Obtención del catálogo de entrenamientos.
- **POST:** Registro de nuevos planes de entrenamiento.
- **GraphQL Query:** Consulta de detalles, ejercicios y calorías estimadas.

MSW se utiliza tanto en el entorno de desarrollo como en las pruebas automatizadas.

### 3. Cobertura de código

Se configuró Jest para generar informes de cobertura mediante el comando:

```bash
npm run test:coverage
```

Se estableció un umbral mínimo global del **90%** para los siguientes indicadores:

- Statements (sentencias).
- Functions (funciones).
- Lines (líneas de código).

El informe permite identificar las partes del código ejecutadas durante las pruebas y aquellas que requieren mayor cobertura.

### 4. Pruebas End-to-End (E2E) con Cypress

Se implementaron cuatro pruebas automatizadas para validar los principales flujos de interacción del usuario:

1. **Navegación y catálogo:** Acceso desde la página de inicio y visualización de los entrenamientos obtenidos mediante REST.
2. **Búsqueda y filtros:** Filtrado por categoría, búsqueda por texto y validación de resultados inexistentes.
3. **Detalle y seguimiento:** Consulta de información GraphQL, marcado de ejercicios, registro de sesión completada y reinicio del progreso.
4. **Registro de entrenamientos:** Creación de un nuevo plan, incorporación al catálogo y consulta de su detalle.

Para ejecutar las pruebas se utiliza Cypress.

### 5. Análisis estático con ESLint

Se configuró ESLint para mantener la consistencia y calidad del código mediante reglas de validación, entre ellas:

- `capitalized-comments`: Verificación del formato de los comentarios.
- `no-unused-vars`: Detección de variables no utilizadas.
- Reglas recomendadas para JavaScript y React Hooks.

## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Johanromanque/fitness-johan-romanque-pfy2202.git
```

### 2. Ingresar al directorio

```bash
cd fitness-johan-romanque-pfy2202
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:5173
```

## Comandos disponibles

| Comando                 | Descripción                                           |
| ----------------------- | ----------------------------------------------------- |
| `npm run dev`           | Inicia el servidor de desarrollo.                     |
| `npm run build`         | Genera la versión de producción.                      |
| `npm run preview`       | Previsualiza la versión de producción.                |
| `npm run lint`          | Ejecuta el análisis estático con ESLint.              |
| `npm run lint:fix`      | Corrige automáticamente los problemas compatibles.    |
| `npm test`              | Ejecuta las pruebas unitarias con Jest.               |
| `npm run test:watch`    | Ejecuta Jest en modo observación.                     |
| `npm run test:coverage` | Ejecuta las pruebas y genera el informe de cobertura. |
| `npm run cy:open`       | Abre la interfaz de Cypress.                          |
| `npm run cy:run`        | Ejecuta las pruebas E2E en modo terminal.             |

## Ejecución de pruebas E2E

Para ejecutar Cypress:

1. Abrir una terminal e iniciar la aplicación:

```bash
npm run dev
```

2. Abrir una segunda terminal y ejecutar:

```bash
npm run cy:open
```

También se pueden ejecutar todas las pruebas directamente desde la terminal:

```bash
npm run cy:run
```

## Estructura del proyecto

```text
fitness-johan-romanque-pfy2202/
│
├── cypress/
│   └── e2e/
│       └── entrenamientos.cy.js
│
├── public/
│   └── mockServiceWorker.js
│
├── src/
│   ├── components/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   └── templates/
│   │
│   ├── graphql/
│   ├── hooks/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── test/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── babel.config.cjs
├── cypress.config.js
├── eslint.config.js
├── jest.config.cjs
├── package.json
└── README.md
```

## Autor

**Johan Romanque**

Analista Programador Computacional – DUOC UC

Proyecto académico: Desarrollo Frontend II (PFY2202).

**Repositorio GitHub:**  
https://github.com/Johanromanque/fitness-johan-romanque-pfy2202
