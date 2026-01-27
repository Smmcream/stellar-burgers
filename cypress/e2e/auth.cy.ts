describe('Авторизация', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/auth/login', { fixture: 'login.json' }).as('login');
    cy.intercept('POST', '**/api/auth/register', { fixture: 'register.json' }).as('register');
    cy.intercept('POST', '**/api/auth/logout', { fixture: 'logout.json' }).as('logout');
    cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' }).as('getUser');
  });

  it('Должен регистрировать нового пользователя', () => {
    cy.visit('/register');
    
    cy.get('[data-testid="name-input"]').type('Test User');
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="register-button"]').click();
    
    cy.wait('@register');
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('Должен авторизовывать существующего пользователя', () => {
    cy.visit('/login');
    
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();
    
    cy.wait('@login');
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('Должен разлогинивать пользователя', () => {
    // Устанавливаем токены
    cy.setCookie('accessToken', 'test-access-token');
    cy.window().then((win) => {
      win.localStorage.setItem('refreshToken', 'test-refresh-token');
    });
    
    // Мокаем запрос пользователя
    cy.intercept('GET', '**/api/auth/user', {
      fixture: 'user.json'
    }).as('getUser');
    
    cy.visit('/profile');
    cy.wait('@getUser');
    
    // Ищем кнопку выхода
    cy.contains('Выход').click();
    cy.wait('@logout');
    
    // Проверяем редирект на логин
    cy.visit('/profile');
    cy.url().should('include', '/login');
  });
});
