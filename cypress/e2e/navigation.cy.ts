describe('Навигация', () => {
  beforeEach(() => {
    cy.visit('/');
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
    cy.get('a[href="/"]').should('have.class', 'active');
    cy.get('a[href="/feed"]').click();
    cy.get('a[href="/feed"]').should('have.class', 'active');
  });
});
