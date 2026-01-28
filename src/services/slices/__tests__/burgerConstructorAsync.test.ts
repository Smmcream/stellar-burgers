// src/services/slices/__tests__/burgerConstructorAsync.test.ts
import reducer, {
  createOrderThunk
} from '../../../features/burger-constructor/burgerConstructorSlice';

const initialState = {
  constructorItems: { bun: null, ingredients: [] },
  orderRequest: false,
  orderModalData: null,
  error: null
};

describe('burgerConstructorSlice async actions', () => {
  it('should handle createOrderThunk.pending', () => {
    const action = { type: createOrderThunk.pending.type };
    const state = reducer(initialState, action);
    
    expect(state.orderRequest).toBe(true);
    expect(state.error).toBe(null);
  });

  it('should handle createOrderThunk.fulfilled', () => {
    const mockOrder = {
      number: 12345,
      name: 'Test Burger',
      success: true
    };
    
    const action = { 
      type: createOrderThunk.fulfilled.type,
      payload: mockOrder
    };
    
    const state = reducer(initialState, action);
    
    expect(state.orderRequest).toBe(false);
    expect(state.orderModalData).toEqual(mockOrder);
    expect(state.constructorItems.bun).toBe(null);
    expect(state.constructorItems.ingredients).toHaveLength(0);
  });

  it('should handle createOrderThunk.rejected', () => {
    const errorMessage = 'Error creating order';
    
    const action = { 
      type: createOrderThunk.rejected.type,
      payload: errorMessage
    };
    
    const state = reducer(initialState, action);
    
    expect(state.orderRequest).toBe(false);
    expect(state.error).toBe(errorMessage);
  });
});