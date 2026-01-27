// наши команды
import './commands';

// для консоли
Cypress.on('uncaught:exception', (err, runnable) => {
  // Возвращаем false
  console.error('Uncaught exception:', err);
  return false;
});

// Логируем все запросы
Cypress.on('window:before:load', (win) => {
  cy.spy(win.console, 'error');
  cy.spy(win.console, 'warn');
});
