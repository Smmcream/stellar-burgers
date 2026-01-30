// auth.cy.ts - ИТОГОВАЯ ИСПРАВЛЕННАЯ ВЕРСИЯ
describe('Авторизация', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/auth/login', { fixture: 'login.json' }).as('login');
    cy.intercept('POST', '**/api/auth/register', { fixture: 'register.json' }).as('register');
    cy.intercept('POST', '**/api/auth/logout', { fixture: 'logout.json' }).as('logout');
    cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' }).as('getUser');
    cy.intercept('GET', '**/api/ingredients', { fixture: 'ingredients.json' }).as('getIngredients');
  });

  it('Должен регистрировать нового пользователя', () => {
    // 1. Идем на главную страницу
    cy.visit('/');
    
    // 2. Ждем загрузки главной страницы
    cy.contains('Соберите бургер', { timeout: 10000 }).should('be.visible');
    
    // 3. Кликаем "Личный кабинет" чтобы попасть на страницу логина
    cy.get('a[href="/profile"]').click();
    cy.url().should('include', '/login');
    
    // 4. На странице логина находим и кликаем "Зарегистрироваться"
    cy.contains('Зарегистрироваться', { timeout: 5000 }).click();
    
    // 5. Проверяем, что попали на страницу регистрации
    cy.url().should('include', '/register');
    cy.contains('Регистрация', { timeout: 10000 }).should('be.visible');
    
    // 6. Заполняем форму регистрации по порядку полей
    cy.get('input').then($inputs => {
      // Проверяем, что есть минимум 3 поля
      expect($inputs.length).to.be.at.least(3);
      
      // Первое поле - Имя
      cy.wrap($inputs[0]).clear().type('Test User');
      
      // Второе поле - Email (уникальный email каждый раз)
      cy.wrap($inputs[1]).clear().type(`test${Date.now()}@example.com`);
      
      // Третье поле - Пароль
      cy.wrap($inputs[2]).clear().type('password123');
    });
    
    // 7. Нажимаем кнопку регистрации
    cy.get('button').contains(/Зарегистрироваться|Register/i).click();
    
    // 8. Ждем запроса регистрации
    cy.wait('@register', { timeout: 10000 });
    
    // 9. После регистрации должно перекинуть на главную
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('Должен авторизовывать существующего пользователя', () => {
    // 1. Идем на главную страницу
    cy.visit('/');
    cy.contains('Соберите бургер', { timeout: 10000 }).should('be.visible');
    
    // 2. Кликаем "Личный кабинет" чтобы попасть на страницу логина
    cy.get('a[href="/profile"]').click();
    cy.url().should('include', '/login');
    
    // 3. Ждем загрузки формы входа
    cy.contains('Вход', { timeout: 10000 }).should('be.visible');
    
    // 4. Заполняем форму входа - по порядку полей
    cy.get('input').then($inputs => {
      // Первое поле - Email
      cy.wrap($inputs[0]).clear().type('test@example.com');
      
      // Второе поле - Пароль
      cy.wrap($inputs[1]).clear().type('password123');
    });
    
    // 5. Нажимаем кнопку входа
    cy.get('button').contains('Войти').click();
    
    // 6. Ждем запроса авторизации
    cy.wait('@login', { timeout: 10000 });
    
    // 7. После входа редиректит на главную
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    
    // 8. Проверяем, что мы на главной
    cy.contains('Соберите бургер').should('be.visible');
  });

  it('Должен разлогинивать пользователя', () => {
    // 1. Сначала логинимся через мок (имитируем авторизованного пользователя)
    cy.setCookie('accessToken', 'test-access-token');
    cy.window().then((win) => {
      win.localStorage.setItem('refreshToken', 'test-refresh-token');
    });
    
    // 2. Идем на главную страницу
    cy.visit('/');
    cy.wait('@getIngredients');
    
    // 3. Переходим в профиль (должно пропустить, так как есть токен)
    cy.get('a[href="/profile"]').click();
    cy.wait('@getUser', { timeout: 10000 });
    
    // 4. Ждем загрузки профиля
    cy.contains('Профиль', { timeout: 10000 }).should('be.visible');
    
    // 5. Ищем кнопку выхода (может быть внизу, поэтому скроллим)
    cy.contains('Выход').scrollIntoView().click();
    
    // 6. Ждем запроса выхода
    cy.wait('@logout', { timeout: 10000 });
    
    // 7. Проверяем, что нас выкинуло на логин при попытке зайти в профиль
    cy.visit('/profile');
    cy.url().should('include', '/login');
    cy.contains('Вход').should('be.visible');
  });
});
