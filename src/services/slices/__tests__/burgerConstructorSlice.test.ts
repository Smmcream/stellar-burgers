import reducer, {
  addIngredient,
  removeIngredient,
  setBun,
  clearConstructor
} from '../../../features/burger-constructor/burgerConstructorSlice';

const initialState = {
  constructorItems: { bun: null, ingredients: [] },
  orderRequest: false,
  orderModalData: null,
  error: null
};

describe('burgerConstructorSlice reducer', () => {
  it('should return the initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('should handle addIngredient', () => {
    const ingredient = { 
      _id: '1', 
      name: 'Test', 
      type: 'main',
      price: 100,
      calories: 200,
      proteins: 5,
      fat: 3,
      carbohydrates: 40,
      image: 'test.jpg',
      image_mobile: 'test-mobile.jpg',
      image_large: 'test-large.jpg',
      __v: 0,
      id: 'temp-1'
    };
    
    const newState = reducer(initialState, addIngredient(ingredient));
    expect(newState.constructorItems.ingredients).toHaveLength(1);
    expect(newState.constructorItems.ingredients[0]).toEqual(ingredient);
  });

  it('should handle removeIngredient', () => {
    const ingredient = { 
      _id: '1', 
      name: 'Test', 
      type: 'main',
      price: 100,
      calories: 200,
      proteins: 5,
      fat: 3,
      carbohydrates: 40,
      image: 'test.jpg',
      image_mobile: 'test-mobile.jpg',
      image_large: 'test-large.jpg',
      __v: 0,
      id: 'temp-1'
    };
    
    let state = reducer(initialState, addIngredient(ingredient));
    expect(state.constructorItems.ingredients).toHaveLength(1);
    
    state = reducer(state, removeIngredient('temp-1'));
    expect(state.constructorItems.ingredients).toHaveLength(0);
  });

  it('should handle setBun', () => {
    const bun = { 
      _id: 'bun1', 
      name: 'Test Bun', 
      type: 'bun',
      price: 100,
      calories: 200,
      proteins: 5,
      fat: 3,
      carbohydrates: 40,
      image: 'test.jpg',
      image_mobile: 'test-mobile.jpg',
      image_large: 'test-large.jpg',
      __v: 0,
      id: 'temp-bun'
    };
    
    const newState = reducer(initialState, setBun(bun));
    expect(newState.constructorItems.bun).toEqual(bun);
  });
});
