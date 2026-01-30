/// <reference types="cypress" />

// Определяем команды
Cypress.Commands.add('login', (email = 'test@example.com', password = 'password123') => {
  cy.visit('/login');
  cy.get('input[name="email"]').type(email);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/');
});

Cypress.Commands.add('addIngredient', (ingredientId: string) => {
  cy.get(`[data-testid="ingredient-${ingredientId}"]`).trigger('dragstart');
  cy.get('[data-testid="constructor-drop-area"]').trigger('drop');
});

Cypress.Commands.add('createOrder', () => {
  cy.get('[data-testid="order-button"]').click();
  cy.get('[data-testid="order-modal"]', { timeout: 10000 }).should('be.visible');
});

// Команда для мока апи
Cypress.Commands.add('mockApi', () => {
  cy.intercept('GET', '**/api/ingredients', {
    fixture: 'ingredients.json'
  }).as('getIngredients');
  
  cy.intercept('POST', '**/api/orders', {
    fixture: 'order.json'
  }).as('createOrder');
  
  cy.intercept('POST', '**/api/auth/login', {
    fixture: 'login.json'
  }).as('login');
});

// Команда для сборки бургера
Cypress.Commands.add('buildBurger', () => {
  // Добавляем булочки
  cy.get('[data-testid="ingredient-bun"]').first().trigger('dragstart');
  cy.get('[data-testid="constructor-bun-top"]').trigger('drop');
  
  // Добавляем сочную начинку
  cy.get('[data-testid="ingredient-main"]').first().trigger('dragstart');
  cy.get('[data-testid="constructor-ingredients"]').trigger('drop');
  
  // Добавляем наш соус
  cy.get('[data-testid="ingredient-sauce"]').first().trigger('dragstart');
  cy.get('[data-testid="constructor-ingredients"]').trigger('drop');
});

// Объявляем типы
declare global {
  namespace Cypress {
    interface Chainable {
      login(email?: string, password?: string): Chainable<void>;
      addIngredient(ingredientId: string): Chainable<void>;
      createOrder(): Chainable<void>;
      mockApi(): Chainable<void>;
      buildBurger(): Chainable<void>;
    }
  }
}
export {};
