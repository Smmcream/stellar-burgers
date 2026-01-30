// наши команды
import './commands';

// ОДИН обработчик для всех необработанных исключений (в том числе тот что на скрине рвеью)
Cypress.on('uncaught:exception', (err, runnable) => {
  // Подавляем предупреждение React Router о флаге "future.v7_relativeSplatPath"
  if (err.message.includes('future.v7_relativeSplatPath')) {
    console.log('Suppressed React Router warning:', err.message);
    return false; // Не проваливаем тест из-за этой ошибки
  }
  
  // Логируем остальные ошибки в консоль
  console.error('Uncaught exception:', err);
  console.error('In runnable:', runnable?.title);
  
  // Для остальных ошибок позволяем тесту упасть
  return true;
});

// Логируем все запросы
Cypress.on('window:before:load', (win) => {
  cy.spy(win.console, 'error');
  cy.spy(win.console, 'warn');
});
