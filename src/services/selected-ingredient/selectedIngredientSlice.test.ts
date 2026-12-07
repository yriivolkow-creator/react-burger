import {
  clearSelectedIngredient,
  selectIngredient,
  selectedIngredientSlice,
} from './selectedIngredientSlice';

import type { TIngredient, TSelectedIngredientState } from '@utils/types';

describe('selectedIngredientSlice', () => {
  const mockIngredient: TIngredient = {
    _id: '1',
    __v: 0,
    carbohydrates: 10,
    fat: 20,
    image: 'image.jpg',
    image_large: 'image_large.jpg',
    image_mobile: 'image_mobile.jpg',
    name: 'Test Ingredient',
    price: 100,
    proteins: 30,
    type: 'bun',
  };

  const initialState: TSelectedIngredientState = {
    ingredient: null,
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const result = selectedIngredientSlice.reducer(undefined, { type: 'unknown' });
      expect(result).toEqual(initialState);
    });
  });

  describe('selectIngredient', () => {
    it('should set selected ingredient', () => {
      const result = selectedIngredientSlice.reducer(
        initialState,
        selectIngredient(mockIngredient)
      );
      expect(result.ingredient).toEqual(mockIngredient);
    });

    it('should replace previously selected ingredient', () => {
      const mockIngredient2: TIngredient = {
        ...mockIngredient,
        _id: '2',
        name: 'Another Ingredient',
      };
      const stateWithIngredient: TSelectedIngredientState = {
        ingredient: mockIngredient,
      };
      const result = selectedIngredientSlice.reducer(
        stateWithIngredient,
        selectIngredient(mockIngredient2)
      );
      expect(result.ingredient).toEqual(mockIngredient2);
    });
  });

  describe('clearSelectedIngredient', () => {
    it('should clear selected ingredient', () => {
      const stateWithIngredient: TSelectedIngredientState = {
        ingredient: mockIngredient,
      };
      const result = selectedIngredientSlice.reducer(
        stateWithIngredient,
        clearSelectedIngredient()
      );
      expect(result.ingredient).toBeNull();
    });

    it('should handle clearing when already null', () => {
      const result = selectedIngredientSlice.reducer(
        initialState,
        clearSelectedIngredient()
      );
      expect(result.ingredient).toBeNull();
    });
  });
});
