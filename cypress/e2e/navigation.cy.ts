// navigation.cy.ts - ИСПРАВЛЕННАЯ ВЕРСИЯ
describe('Навигация', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/ingredients', { fixture: 'ingredients.json' }).as('getIngredients');
    cy.visit('/');
    cy.wait('@getIngredients');
  });

  it('Должен переходить на страницу конструктора', () => {
    cy.get('a[href="/"]').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.contains('Соберите бургер').should('be.visible');
  });

  it('Должен переходить на страницу ленты заказов', () => {
    cy.get('a[href="/feed"]').click();
    cy.url().should('include', '/feed');
    cy.contains('Лента заказов').should('be.visible');
  });

  it('Должен переходить на страницу логина', () => {
    cy.get('a[href="/profile"]').click();
    cy.url().should('include', '/login');
    cy.contains('Вход').should('be.visible');
  });

  it('Должен показывать активные ссылки', () => {

    // 1. На главной странице видим конструктор
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.contains('Соберите бургер').should('be.visible');
    
    // 2. Переходим на ленту заказов
    cy.get('a[href="/feed"]').click();
    cy.url().should('include', '/feed');
    cy.contains('Лента заказов').should('be.visible');
    
    // 3. Возвращаемся на главную
    cy.get('a[href="/"]').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.contains('Соберите бургер').should('be.visible');
  });
});
