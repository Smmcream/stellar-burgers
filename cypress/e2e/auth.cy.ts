// auth.cy.ts - исправила ошибки!
describe('Авторизация', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/auth/login', { fixture: 'login.json' }).as('login');
    cy.intercept('POST', '**/api/auth/register', { fixture: 'register.json' }).as('register');
    cy.intercept('POST', '**/api/auth/logout', { fixture: 'logout.json' }).as('logout');
    cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' }).as('getUser');
    cy.intercept('GET', '**/api/ingredients', { fixture: 'ingredients.json' }).as('getIngredients');
  });

  it('Должен регистрировать нового пользователя', () => {
    cy.visit('/register');
    
    // Ждем загрузки страницы
    cy.contains('Регистрация', { timeout: 10000 }).should('be.visible');
    
    // по порядку полей
    cy.get('input').then($inputs => {
      // Проверяем, что есть минимум 3 поля
      expect($inputs.length).to.be.at.least(3);
      
      // Первое поле - Имя
      cy.wrap($inputs[0]).clear().type('Test User');
      
      // Второе поле - Email
      cy.wrap($inputs[1]).clear().type(`test${Date.now()}@example.com`);
      
      // Третье поле - Пароль
      cy.wrap($inputs[2]).clear().type('password123');
    });
    
    // Нажимаем кнопку регистрации
    cy.get('button').contains(/Зарегистрироваться|Register/i).click();
    
    // Ждем запроса регистрации
    cy.wait('@register', { timeout: 10000 });
    
    // После регистрации должно перекинуть на главную
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('Должен авторизовывать существующего пользователя', () => {
    cy.visit('/login');
    
    // Ждем загрузки формы
    cy.contains('Вход', { timeout: 10000 }).should('be.visible');
    
    // Заполняем форму входа - также по порядку
    cy.get('input').then($inputs => {
      // Первое поле - Email
      cy.wrap($inputs[0]).clear().type('test@example.com');
      
      // Второе поле - Пароль
      cy.wrap($inputs[1]).clear().type('password123');
    });
    
    // Нажимаем кнопку входа
    cy.get('button').contains('Войти').click();
    
    // Ждем запроса авторизации
    cy.wait('@login', { timeout: 10000 });
    
    // После входа редиректит на главную
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    
    // Проверяем, что мы на главной
    cy.contains('Соберите бургер').should('be.visible');
  });

  it('Должен разлогинивать пользователя', () => {
    // 1. Сначала логинимся через мок
    cy.setCookie('accessToken', 'test-access-token');
    cy.window().then((win) => {
      win.localStorage.setItem('refreshToken', 'test-refresh-token');
    });
    
    cy.visit('/');
    cy.wait('@getIngredients');
    
    // 2. Переходим в профиль
    cy.get('a[href="/profile"]').click();
    cy.wait('@getUser', { timeout: 10000 });
    
    // 3. Ждем загрузки профиля
    cy.contains('Профиль', { timeout: 10000 }).should('be.visible');
    
    // 4. Ищем кнопку выхода
    cy.contains('Выход').scrollIntoView().click();
    
    // 5. Ждем запроса выхода
    cy.wait('@logout', { timeout: 10000 });
    
    // 6. Проверяем, что нас выкинуло на логин при попытке зайти в профиль
    cy.visit('/profile');
    cy.url().should('include', '/login');
    cy.contains('Вход').should('be.visible');
  });
});
