describe('Flujos End-to-End de FitTrack Pro', () => {
  it('1. Navega desde Inicio y lista los entrenamientos desde la API REST', () => {
    cy.visit('/');

    cy.contains('h1', 'Registra tus rutinas y controla tu progreso diario').should('be.visible');
    cy.get('[data-testid="cta-ver-entrenamientos"]').click();

    cy.hash().should('eq', '#/entrenamientos');
    cy.get('[data-testid="lista-entrenamientos"] article').should('have.length', 5);
    cy.contains('Cardio HIIT Express').should('be.visible');
    cy.contains('30 min').should('be.visible');
    cy.contains('Fuerza Tren Superior').should('be.visible');
  });

  it('2. Filtra entrenamientos por categoría y búsqueda por texto', () => {
    cy.visit('/#/entrenamientos');

    cy.get('[data-testid="lista-entrenamientos"]').should('be.visible');

    // Filtra por categoría Fuerza.
    cy.get('[data-testid="filtro-fuerza"]').click();
    cy.contains('Fuerza Tren Superior').should('be.visible');
    cy.contains('Fuerza Piernas y Glúteos').should('be.visible');
    cy.contains('Cardio HIIT Express').should('not.exist');

    // Restablece y filtra por texto.
    cy.get('[data-testid="filtro-todas"]').click();
    cy.get('[data-testid="input-busqueda"]').type('Movilidad');
    cy.contains('Movilidad y Flexibilidad Total').should('be.visible');
    cy.get('[data-testid="lista-entrenamientos"] article').should('have.length', 1);

    // Valida mensaje sin resultados.
    cy.get('[data-testid="input-busqueda"]').clear().type('Plan inexistente');
    cy.get('[data-testid="sin-resultados"]').should('be.visible');
  });

  it('3. Consulta el detalle vía GraphQL y realiza el seguimiento de la sesión', () => {
    cy.visit('/#/entrenamientos');

    cy.get('[data-testid="ver-detalle-cardio-hiit-express"]').click();
    cy.hash().should('eq', '#/entrenamientos/cardio-hiit-express');

    // Valida datos provenientes de GraphQL.
    cy.contains('h1', 'Cardio HIIT Express').should('be.visible');
    cy.get('[data-testid="detalle-calorias"]').should('contain', '380 kcal');
    cy.get('[data-testid="lista-ejercicios"] article').should('have.length', 4);
    cy.contains('Jumping Jacks').should('be.visible');
    cy.contains('45 seg').should('be.visible');

    // Marca el primer ejercicio como completado.
    cy.get('[data-testid="ejercicio-ej-1"]').contains('button', 'Marcar hecho').click();
    cy.get('[data-testid="progreso-texto"]').should('contain', '1 de 4 ejercicios (25%)');

    // Completa el entrenamiento completo.
    cy.get('[data-testid="banner-seguimiento"]')
      .contains('button', 'Completar entrenamiento')
      .click();
    cy.get('[data-testid="estado-sesion-completada"]').should(
      'contain',
      'Sesión completada · 380 kcal registradas'
    );

    // Reinicia el progreso.
    cy.get('[data-testid="banner-seguimiento"]').contains('button', 'Reiniciar').click();
    cy.get('[data-testid="progreso-texto"]').should('contain', '0 de 4 ejercicios (0%)');
  });

  it('4. Registra un nuevo plan de entrenamiento y consulta su detalle', () => {
    cy.visit('/#/entrenamientos');

    cy.contains('button', 'Registrar nuevo plan').click();
    cy.get('[data-testid="form-entrenamiento"]').should('be.visible');

    cy.get('[data-testid="input-titulo"]').type('Circuito Full Body Cypress');
    cy.get('[data-testid="input-duracion"]').clear().type('45');
    cy.get('[data-testid="select-categoria"]').select('HIIT');
    cy.get('[data-testid="select-nivel"]').select('Intermedio');
    cy.get('[data-testid="input-descripcion"]').type('Rutina creada desde prueba E2E.');

    cy.contains('button', 'Guardar entrenamiento').click();

    // Verifica que aparece en el listado y se puede abrir su detalle GraphQL.
    cy.contains('h3', 'Circuito Full Body Cypress').should('be.visible');
    cy.contains('h3', 'Circuito Full Body Cypress')
      .closest('article')
      .contains('a', 'Ver detalle y ejercicios')
      .click();

    cy.contains('h1', 'Circuito Full Body Cypress').should('be.visible');
    cy.get('[data-testid="detalle-calorias"]').should('contain', '360 kcal');
    cy.contains('Bloque principal del plan').should('be.visible');
  });
});
