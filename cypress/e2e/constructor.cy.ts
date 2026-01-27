describe('Burger Constructor', () => {
  beforeEach(() => {
    // Очищаем всё перед тестами
    cy.clearCookies();
    cy.clearLocalStorage();
    
    // Мокаем все API запросы
    cy.intercept('GET', '**/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');
    
    cy.intercept('POST', '**/api/orders', {
      fixture: 'order.json'
    }).as('createOrder');
    
    cy.intercept('POST', '**/api/auth/login', {
      fixture: 'login.json'
    }).as('login');
    
    cy.visit('/');
    cy.wait('@getIngredients');
  });

  describe('Добавление ингредиентов в конструктор', () => {
    it('Должен добавлять ингредиент из списка в конструктор', () => {
      // Проверяем что конструктор пуст
      cy.contains('Выберите начинку').should('be.visible');
      
      // Добавляем ингредиент
      cy.get('[data-testid^="ingredient"]').first().click();
      
      // Проверяем что ингредиент появился в конструкторе
      cy.get('[data-testid="constructor-item"]').should('exist');
    });
  });

  describe('Модальное окно с описанием ингредиента', () => {
    it('Должен открывать и закрывать модальное окно', () => {
      cy.contains('Краторная булка').click();
      cy.get('[class*="modal"]').should('be.visible');
      cy.get('body').type('{esc}');
      cy.get('[class*="modal"]').should('not.exist');
    });

    it('Должен показывать данные того ингредиента, по которому кликнули', () => {
      cy.contains('Краторная булка').click();
      cy.get('[class*="modal"]').contains('Краторная булка').should('be.visible');
      cy.get('[class*="modal"]').contains('1255').should('be.visible');
    });
  });

  describe('Создание заказа', () => {
    it('Должен создавать заказ и очищать конструктор', () => {
      // 1. Устанавливаем фейковые токены авторизации
      cy.setCookie('accessToken', 'test-access-token');
      cy.window().then((win) => {
        win.localStorage.setItem('refreshToken', 'test-refresh-token');
      });
      
      // 2. Логинимся (если требуется)
      cy.intercept('GET', '**/api/auth/user', {
        fixture: 'user.json'
      }).as('getUser');
      
      // 3. Добавляем ингредиенты в конструктор
      cy.contains('Краторная булка').click(); // булка
      cy.contains('Биокотлета').click(); // начинка
      
      // 4. Оформляем заказ
      cy.contains('Оформить заказ').click();
      cy.wait('@createOrder');
      
      // 5. Проверяем модальное окно с номером заказа
      cy.get('[class*="modal"]').should('be.visible');
      cy.contains('12345').should('be.visible');
      
      // 6. Закрываем модальное окно
      cy.get('body').type('{esc}');
      
      // 7. Проверяем что конструктор очистился
      cy.contains('Выберите начинку').should('be.visible');
      
      // 8. Очищаем токены после теста
      cy.clearCookie('accessToken');
      cy.window().then((win) => {
        win.localStorage.removeItem('refreshToken');
      });
    });
  });
});
