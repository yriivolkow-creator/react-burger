import {
  addIngredient,
  burgerConstructorSlice,
  clearConstructor,
  moveIngredient,
  removeIngredient,
  setBun,
} from './burgerConstructorSlice';

import type { TBurgerConstructorState, TIngredient } from '@utils/types';

describe('burgerConstructorSlice', () => {
  const mockBun: TIngredient = {
    _id: 'bun-1',
    __v: 0,
    carbohydrates: 10,
    fat: 20,
    image: 'bun.jpg',
    image_large: 'bun_large.jpg',
    image_mobile: 'bun_mobile.jpg',
    name: 'Test Bun',
    price: 100,
    proteins: 30,
    type: 'bun',
  };

  const mockSauce: TIngredient = {
    _id: 'sauce-1',
    __v: 0,
    carbohydrates: 5,
    fat: 10,
    image: 'sauce.jpg',
    image_large: 'sauce_large.jpg',
    image_mobile: 'sauce_mobile.jpg',
    name: 'Test Sauce',
    price: 50,
    proteins: 5,
    type: 'sauce',
  };

  const mockMain: TIngredient = {
    _id: 'main-1',
    __v: 0,
    carbohydrates: 15,
    fat: 30,
    image: 'main.jpg',
    image_large: 'main_large.jpg',
    image_mobile: 'main_mobile.jpg',
    name: 'Test Main',
    price: 150,
    proteins: 40,
    type: 'main',
  };

  const initialState: TBurgerConstructorState = {
    bun: null,
    ingredients: [],
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const result = burgerConstructorSlice.reducer(undefined, { type: 'unknown' });
      expect(result).toEqual(initialState);
    });
  });

  describe('setBun', () => {
    it('should set bun when ingredient type is bun', () => {
      const result = burgerConstructorSlice.reducer(initialState, setBun(mockBun));
      expect(result.bun).toEqual(mockBun);
    });

    it('should not set bun when ingredient type is not bun', () => {
      const result = burgerConstructorSlice.reducer(initialState, setBun(mockSauce));
      expect(result.bun).toBeNull();
    });

    it('should replace existing bun', () => {
      const stateWithBun: TBurgerConstructorState = {
        ...initialState,
        bun: mockBun,
      };
      const newBun: TIngredient = { ...mockBun, _id: 'bun-2', name: 'New Bun' };
      const result = burgerConstructorSlice.reducer(stateWithBun, setBun(newBun));
      expect(result.bun).toEqual(newBun);
    });
  });

  describe('addIngredient', () => {
    it('should add sauce to ingredients', () => {
      const result = burgerConstructorSlice.reducer(
        initialState,
        addIngredient(mockSauce)
      );
      expect(result.ingredients).toHaveLength(1);
      expect(result.ingredients[0]._id).toBe('sauce-1');
      expect(result.ingredients[0].id).toBeDefined();
    });

    it('should add main to ingredients', () => {
      const result = burgerConstructorSlice.reducer(
        initialState,
        addIngredient(mockMain)
      );
      expect(result.ingredients).toHaveLength(1);
      expect(result.ingredients[0]._id).toBe('main-1');
    });

    it('should not add bun to ingredients', () => {
      const result = burgerConstructorSlice.reducer(
        initialState,
        addIngredient(mockBun)
      );
      expect(result.ingredients).toHaveLength(0);
    });

    it('should add multiple ingredients', () => {
      let state = burgerConstructorSlice.reducer(initialState, addIngredient(mockSauce));
      state = burgerConstructorSlice.reducer(state, addIngredient(mockMain));
      expect(state.ingredients).toHaveLength(2);
    });

    it('should generate unique id for each ingredient', () => {
      const result1 = burgerConstructorSlice.reducer(
        initialState,
        addIngredient(mockSauce)
      );
      const result2 = burgerConstructorSlice.reducer(result1, addIngredient(mockSauce));
      expect(result2.ingredients[0].id).not.toBe(result2.ingredients[1].id);
    });
  });

  describe('removeIngredient', () => {
    const stateWithIngredients: TBurgerConstructorState = {
      bun: null,
      ingredients: [
        { ...mockSauce, id: 'sauce-id-1' },
        { ...mockMain, id: 'main-id-1' },
      ],
    };

    it('should remove ingredient by id', () => {
      const result = burgerConstructorSlice.reducer(
        stateWithIngredients,
        removeIngredient('sauce-id-1')
      );
      expect(result.ingredients).toHaveLength(1);
      expect(result.ingredients[0]._id).toBe('main-1');
    });

    it('should not modify state if ingredient not found', () => {
      const result = burgerConstructorSlice.reducer(
        stateWithIngredients,
        removeIngredient('non-existent-id')
      );
      expect(result.ingredients).toHaveLength(2);
    });
  });

  describe('moveIngredient', () => {
    const stateWithIngredients: TBurgerConstructorState = {
      bun: null,
      ingredients: [
        { ...mockSauce, id: 'id-1' },
        { ...mockMain, id: 'id-2' },
      ],
    };

    it('should move ingredient from one position to another', () => {
      const result = burgerConstructorSlice.reducer(
        stateWithIngredients,
        moveIngredient({ fromIndex: 0, toIndex: 1 })
      );
      expect(result.ingredients[0]._id).toBe('main-1');
      expect(result.ingredients[1]._id).toBe('sauce-1');
    });

    it('should not move if fromIndex is out of bounds', () => {
      const result = burgerConstructorSlice.reducer(
        stateWithIngredients,
        moveIngredient({ fromIndex: 5, toIndex: 0 })
      );
      expect(result.ingredients).toEqual(stateWithIngredients.ingredients);
    });

    it('should not move if toIndex is out of bounds', () => {
      const result = burgerConstructorSlice.reducer(
        stateWithIngredients,
        moveIngredient({ fromIndex: 0, toIndex: 5 })
      );
      expect(result.ingredients).toEqual(stateWithIngredients.ingredients);
    });

    it('should not move if indices are the same', () => {
      const result = burgerConstructorSlice.reducer(
        stateWithIngredients,
        moveIngredient({ fromIndex: 0, toIndex: 0 })
      );
      expect(result.ingredients).toEqual(stateWithIngredients.ingredients);
    });

    it('should not move with negative indices', () => {
      const result = burgerConstructorSlice.reducer(
        stateWithIngredients,
        moveIngredient({ fromIndex: -1, toIndex: 0 })
      );
      expect(result.ingredients).toEqual(stateWithIngredients.ingredients);
    });
  });

  describe('clearConstructor', () => {
    it('should clear all ingredients and bun', () => {
      const stateWithData: TBurgerConstructorState = {
        bun: mockBun,
        ingredients: [
          { ...mockSauce, id: 'sauce-id-1' },
          { ...mockMain, id: 'main-id-1' },
        ],
      };
      const result = burgerConstructorSlice.reducer(stateWithData, clearConstructor());
      expect(result.bun).toBeNull();
      expect(result.ingredients).toHaveLength(0);
    });
  });
});
