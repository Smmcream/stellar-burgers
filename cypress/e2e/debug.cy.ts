describe('Debug: find elements', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4000/');
    cy.wait(2000);
  });

  it('Показывает все элементы на странице', () => {
    // 1. Выводим весь HTML для отладки
    cy.get('body').then(($body) => {
      console.log('ВСЕ ТЕКСТЫ на странице:', $body.text());
    });
    
    // 2. Ищем "Краторная булка"
    cy.get('body').contains('Краторная булка').then(($el) => {
      console.log('Элемент "Краторная булка":', $el.attr('class'));
    });
    
    // 3. Ищем конструктор
    cy.get('body').then(($body) => {
      const constructor = $body.find('[class*="burger"], [class*="constructor"], [class*="bun"]');
      console.log('Конструктор найден?', constructor.length > 0);
      console.log('Класс конструктора:', constructor.attr('class'));
    });
    
    // 4. Ищем кнопку "Оформить заказ"
    cy.get('button').contains('Оформить заказ').then(($btn) => {
      console.log('Кнопка "Оформить заказ":', $btn.attr('class'));
    });
  });
});
