// src/services/slices/__tests__/userSlice.test.ts
import reducer, {
  clearError
} from '../../../features/user/userSlice';

const initialState = {
  user: null,
  isLoading: false,
  error: undefined,
  isAuth: false
};

describe('userSlice reducer', () => {
  it('should return the initial state', () => {
    expect(reducer(undefined, { type: '' })).toEqual(initialState);
  });

  it('should handle clearError', () => {
    const stateWithError = {
      ...initialState,
      error: 'Some error'
    };
    
    const newState = reducer(stateWithError, clearError());
    expect(newState.error).toBeUndefined();
  });
});
