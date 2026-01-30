describe('Cypress test', () => {
  it('visits the app', () => {
    cy.visit('http://localhost:4000');
    cy.get('body').should('exist');
  });
});
