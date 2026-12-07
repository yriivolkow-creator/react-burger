import { closeOrderModal, orderSlice } from './orderSlice';
import { createOrder } from './orderThunks';

import type { TOrderState } from '@utils/types';

describe('orderSlice', () => {
  const initialState: TOrderState = {
    currentRequestId: null,
    error: null,
    isModalOpen: false,
    number: null,
    status: 'idle',
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const result = orderSlice.reducer(undefined, { type: 'unknown' });
      expect(result).toEqual(initialState);
    });
  });

  describe('reducers', () => {
    it('should handle closeOrderModal', () => {
      const stateWithOrder: TOrderState = {
        currentRequestId: null,
        error: null,
        isModalOpen: true,
        number: 12345,
        status: 'succeeded',
      };
      const result = orderSlice.reducer(stateWithOrder, closeOrderModal());
      expect(result.isModalOpen).toBe(false);
      expect(result.number).toBeNull();
      expect(result.status).toBe('idle');
      expect(result.error).toBeNull();
      expect(result.currentRequestId).toBeNull();
    });
  });

  describe('extraReducers - createOrder', () => {
    it('should handle pending', () => {
      const action = {
        meta: { requestId: 'test-request-id' },
        type: createOrder.pending.type,
      };
      const result = orderSlice.reducer(initialState, action);
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
      expect(result.isModalOpen).toBe(false);
      expect(result.number).toBeNull();
      expect(result.currentRequestId).toBe('test-request-id');
    });

    it('should handle fulfilled with matching requestId', () => {
      const pendingState = orderSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: createOrder.pending.type,
      });

      const result = orderSlice.reducer(pendingState, {
        meta: { requestId: 'test-request-id' },
        payload: 12345,
        type: createOrder.fulfilled.type,
      });

      expect(result.status).toBe('succeeded');
      expect(result.error).toBeNull();
      expect(result.isModalOpen).toBe(true);
      expect(result.number).toBe(12345);
      expect(result.currentRequestId).toBeNull();
    });

    it('should ignore fulfilled with non-matching requestId', () => {
      const pendingState = orderSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: createOrder.pending.type,
      });

      const result = orderSlice.reducer(pendingState, {
        meta: { requestId: 'different-request-id' },
        payload: 12345,
        type: createOrder.fulfilled.type,
      });

      expect(result.status).toBe('pending');
      expect(result.currentRequestId).toBe('test-request-id');
    });

    it('should handle rejected with matching requestId', () => {
      const pendingState = orderSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: createOrder.pending.type,
      });

      const result = orderSlice.reducer(pendingState, {
        meta: { requestId: 'test-request-id', aborted: false },
        payload: 'Order creation failed',
        type: createOrder.rejected.type,
      });

      expect(result.status).toBe('failed');
      expect(result.error).toBe('Order creation failed');
      expect(result.isModalOpen).toBe(false);
      expect(result.number).toBeNull();
      expect(result.currentRequestId).toBeNull();
    });

    it('should ignore rejected with non-matching requestId', () => {
      const pendingState = orderSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: createOrder.pending.type,
      });

      const result = orderSlice.reducer(pendingState, {
        meta: { requestId: 'different-request-id', aborted: false },
        payload: 'Order creation failed',
        type: createOrder.rejected.type,
      });

      expect(result.status).toBe('pending');
      expect(result.currentRequestId).toBe('test-request-id');
    });

    it('should handle aborted request', () => {
      const pendingState = orderSlice.reducer(initialState, {
        meta: { requestId: 'test-request-id' },
        type: createOrder.pending.type,
      });

      const result = orderSlice.reducer(pendingState, {
        meta: { requestId: 'test-request-id', aborted: true },
        type: createOrder.rejected.type,
      });

      expect(result.status).toBe('idle');
      expect(result.error).toBeNull();
      expect(result.currentRequestId).toBeNull();
    });
  });
});
