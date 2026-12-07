import {
  onClose,
  onError,
  onMessage,
  onOpen,
  ordersFeedSlice,
  wsConnect,
  wsConnecting,
  wsDisconnect,
} from './ordersFeedSlice';

import type { TOrder, TOrdersState, TOrdersResponse } from '@utils/types';

describe('ordersFeedSlice', () => {
  const mockOrder: TOrder = {
    _id: 'order-1',
    createdAt: '2024-01-01T00:00:00.000Z',
    ingredients: ['ingredient-1', 'ingredient-2'],
    name: 'Test Order',
    number: 12345,
    status: 'done',
    updatedAt: '2024-01-01T00:00:00.000Z',
  };

  const initialState: TOrdersState = {
    error: null,
    orders: [],
    status: 'idle',
    total: 0,
    totalToday: 0,
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const result = ordersFeedSlice.reducer(undefined, { type: 'unknown' });
      expect(result).toEqual(initialState);
    });
  });

  describe('reducers', () => {
    it('should handle onOpen', () => {
      const stateWithError: TOrdersState = {
        ...initialState,
        error: 'Some error',
      };
      const result = ordersFeedSlice.reducer(stateWithError, onOpen());
      expect(result.error).toBeNull();
    });

    it('should handle onClose', () => {
      const connectedState: TOrdersState = {
        ...initialState,
        orders: [mockOrder],
        status: 'succeeded',
        total: 100,
        totalToday: 10,
      };
      const result = ordersFeedSlice.reducer(connectedState, onClose());
      expect(result.status).toBe('idle');
    });

    it('should handle onError', () => {
      const result = ordersFeedSlice.reducer(initialState, onError('Connection failed'));
      expect(result.error).toBe('Connection failed');
      expect(result.status).toBe('failed');
    });

    it('should handle onMessage', () => {
      const payload: TOrdersResponse = {
        orders: [mockOrder],
        success: true,
        total: 100,
        totalToday: 10,
      };
      const result = ordersFeedSlice.reducer(initialState, onMessage(payload));
      expect(result.orders).toHaveLength(1);
      expect(result.orders[0]).toEqual(mockOrder);
      expect(result.total).toBe(100);
      expect(result.totalToday).toBe(10);
    });
  });

  describe('extraReducers', () => {
    it('should handle wsConnecting', () => {
      const result = ordersFeedSlice.reducer(initialState, wsConnecting());
      expect(result.status).toBe('pending');
    });

    it('should handle wsConnect', () => {
      const stateWithError: TOrdersState = {
        ...initialState,
        error: 'Some error',
        status: 'pending',
      };
      const result = ordersFeedSlice.reducer(stateWithError, wsConnect('ws://test'));
      expect(result.status).toBe('succeeded');
      expect(result.error).toBeNull();
    });

    it('should handle wsDisconnect', () => {
      const connectedState: TOrdersState = {
        error: null,
        orders: [mockOrder],
        status: 'succeeded',
        total: 100,
        totalToday: 10,
      };
      const result = ordersFeedSlice.reducer(connectedState, wsDisconnect());
      expect(result.status).toBe('idle');
      expect(result.orders).toHaveLength(0);
      expect(result.total).toBe(0);
      expect(result.totalToday).toBe(0);
    });

    it('should handle onMessage via extraReducers', () => {
      const payload: TOrdersResponse = {
        orders: [mockOrder],
        success: true,
        total: 100,
        totalToday: 10,
      };
      const result = ordersFeedSlice.reducer(initialState, onMessage(payload));
      expect(result.orders).toEqual([mockOrder]);
      expect(result.total).toBe(100);
      expect(result.totalToday).toBe(10);
    });
  });
});
