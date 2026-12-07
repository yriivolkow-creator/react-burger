import { ingredientsAdapter, ingredientsSlice } from './ingredientsSlice';
import { fetchIngredients } from './ingredientsThunks';

import type { TIngredient, TIngredientsState } from '@utils/types';

describe('ingredientsSlice', () => {
  const mockIngredient: TIngredient = {
    _id: '1',
    __v: 0,
    carbohydrates: 10,
    fat: 20,
    image: 'image.jpg',
    image_large: 'image_large.jpg',
    image_mobile: 'image_mobile.jpg',
    name: 'Test Bun',
    price: 100,
    proteins: 30,
    type: 'bun',
  };

  const mockIngredient2: TIngredient = {
    _id: '2',
    __v: 0,
    carbohydrates: 15,
    fat: 25,
    image: 'image2.jpg',
    image_large: 'image2_large.jpg',
    image_mobile: 'image2_mobile.jpg',
    name: 'Test Sauce',
    price: 50,
    proteins: 5,
    type: 'sauce',
  };

  const initialState: TIngredientsState = ingredientsAdapter.getInitialState({
    currentRequestId: null,
    error: null,
    status: 'idle',
  });

  describe('initial state', () => {
    it('should return the initial state', () => {
      const result = ingredientsSlice.reducer(undefined, { type: 'unknown' });
      expect(result.status).toBe('idle');
      expect(result.error).toBeNull();
      expect(result.currentRequestId).toBeNull();
    });
  });

  describe('extraReducers - fetchIngredients', () => {
    it('should handle pending', () => {
      const action = {
        meta: { requestId: 'test-request-id' },
        type: fetchIngredients.pending.type,
      };
      const result = ingredientsSlice.reducer(initialState, action);
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
      expect(result.currentRequestId).toBe('test-request-id');
    });

    it('should handle fulfilled with matching requestId', () => {
      const pendingState = ingredientsSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: fetchIngredients.pending.type,
      });

      const result = ingredientsSlice.reducer(pendingState, {
        meta: { requestId: 'test-request-id' },
        payload: [mockIngredient, mockIngredient2],
        type: fetchIngredients.fulfilled.type,
      });

      expect(result.status).toBe('succeeded');
      expect(result.error).toBeNull();
      expect(result.currentRequestId).toBeNull();
      expect(result.entities['1']).toEqual(mockIngredient);
      expect(result.entities['2']).toEqual(mockIngredient2);
    });

    it('should ignore fulfilled with non-matching requestId', () => {
      const pendingState = ingredientsSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: fetchIngredients.pending.type,
      });

      const result = ingredientsSlice.reducer(pendingState, {
        meta: { requestId: 'different-request-id' },
        payload: [mockIngredient],
        type: fetchIngredients.fulfilled.type,
      });

      expect(result.status).toBe('pending');
      expect(result.currentRequestId).toBe('test-request-id');
    });

    it('should handle rejected with matching requestId', () => {
      const pendingState = ingredientsSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: fetchIngredients.pending.type,
      });

      const result = ingredientsSlice.reducer(pendingState, {
        meta: { requestId: 'test-request-id', aborted: false },
        payload: 'Network error',
        type: fetchIngredients.rejected.type,
      });

      expect(result.status).toBe('failed');
      expect(result.error).toBe('Network error');
      expect(result.currentRequestId).toBeNull();
    });

    it('should ignore rejected with non-matching requestId', () => {
      const pendingState = ingredientsSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: fetchIngredients.pending.type,
      });

      const result = ingredientsSlice.reducer(pendingState, {
        meta: { requestId: 'different-request-id', aborted: false },
        payload: 'Network error',
        type: fetchIngredients.rejected.type,
      });

      expect(result.status).toBe('pending');
      expect(result.currentRequestId).toBe('test-request-id');
    });

    it('should handle aborted request', () => {
      const pendingState = ingredientsSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: fetchIngredients.pending.type,
      });

      const result = ingredientsSlice.reducer(pendingState, {
        meta: { requestId: 'test-request-id', aborted: true },
        type: fetchIngredients.rejected.type,
      });

      expect(result.status).toBe('idle');
      expect(result.error).toBeNull();
      expect(result.currentRequestId).toBeNull();
    });
  });

  describe('adapter selectors', () => {
    const pendingState = ingredientsSlice.reducer(initialState, {
      meta: { requestId: 'test-id' },
      type: fetchIngredients.pending.type,
    });

    const stateWithIngredients = ingredientsSlice.reducer(pendingState, {
      meta: { requestId: 'test-id' },
      payload: [mockIngredient, mockIngredient2],
      type: fetchIngredients.fulfilled.type,
    });

    it('should select all ingredients', () => {
      const allIngredients = ingredientsAdapter
        .getSelectors()
        .selectAll(stateWithIngredients);
      expect(allIngredients).toHaveLength(2);
    });

    it('should select ingredient by id', () => {
      const ingredient = ingredientsAdapter
        .getSelectors()
        .selectById(stateWithIngredients, '1');
      expect(ingredient).toEqual(mockIngredient);
    });
  });
});
