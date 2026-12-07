import { authSlice, clearAuthError, markAuthChecked } from './authSlice';
import {
  checkUserAuth,
  forgotPassword,
  loginUser,
  logoutUser,
  registerUser,
  resetPassword,
  updateCurrentUser,
} from './authThunks';

import type { TAuthState } from '@utils/types';

describe('authSlice', () => {
  const initialState: TAuthState = {
    error: null,
    isChecked: false,
    status: 'idle',
    user: null,
  };

  describe('initial state', () => {
    it('should return the initial state', () => {
      const result = authSlice.reducer(undefined, { type: 'unknown' });
      expect(result).toEqual(initialState);
    });
  });

  describe('reducers', () => {
    it('should handle clearAuthError', () => {
      const stateWithError: TAuthState = {
        ...initialState,
        error: 'Some error',
      };
      const result = authSlice.reducer(stateWithError, clearAuthError());
      expect(result.error).toBeNull();
    });

    it('should handle markAuthChecked', () => {
      const result = authSlice.reducer(initialState, markAuthChecked());
      expect(result.isChecked).toBe(true);
    });
  });

  describe('extraReducers - registerUser', () => {
    it('should handle pending', () => {
      const result = authSlice.reducer(initialState, {
        type: registerUser.pending.type,
      });
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
    });

    it('should handle fulfilled', () => {
      const mockUser = { email: 'test@test.com', name: 'Test User' };
      const result = authSlice.reducer(initialState, {
        payload: { user: mockUser },
        type: registerUser.fulfilled.type,
      });
      expect(result.status).toBe('succeeded');
      expect(result.user).toEqual(mockUser);
      expect(result.error).toBeNull();
    });

    it('should handle rejected with payload', () => {
      const result = authSlice.reducer(initialState, {
        payload: 'Registration failed',
        type: registerUser.rejected.type,
      });
      expect(result.status).toBe('failed');
      expect(result.error).toBe('Registration failed');
    });

    it('should handle rejected without payload', () => {
      const result = authSlice.reducer(initialState, {
        error: { message: 'Network error' },
        type: registerUser.rejected.type,
      });
      expect(result.status).toBe('failed');
      expect(result.error).toBe('Network error');
    });
  });

  describe('extraReducers - loginUser', () => {
    it('should handle pending', () => {
      const result = authSlice.reducer(initialState, {
        type: loginUser.pending.type,
      });
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
    });

    it('should handle fulfilled', () => {
      const mockUser = { email: 'test@test.com', name: 'Test User' };
      const result = authSlice.reducer(initialState, {
        payload: { user: mockUser },
        type: loginUser.fulfilled.type,
      });
      expect(result.status).toBe('succeeded');
      expect(result.user).toEqual(mockUser);
    });

    it('should handle rejected', () => {
      const result = authSlice.reducer(initialState, {
        payload: 'Invalid credentials',
        type: loginUser.rejected.type,
      });
      expect(result.status).toBe('failed');
      expect(result.error).toBe('Invalid credentials');
    });
  });

  describe('extraReducers - checkUserAuth', () => {
    it('should handle pending', () => {
      const result = authSlice.reducer(initialState, {
        type: checkUserAuth.pending.type,
      });
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
    });

    it('should handle fulfilled', () => {
      const mockUser = { email: 'test@test.com', name: 'Test User' };
      const result = authSlice.reducer(initialState, {
        payload: mockUser,
        type: checkUserAuth.fulfilled.type,
      });
      expect(result.status).toBe('succeeded');
      expect(result.user).toEqual(mockUser);
      expect(result.isChecked).toBe(true);
    });

    it('should handle rejected', () => {
      const result = authSlice.reducer(initialState, {
        type: checkUserAuth.rejected.type,
      });
      expect(result.status).toBe('idle');
      expect(result.user).toBeNull();
      expect(result.isChecked).toBe(true);
    });
  });

  describe('extraReducers - logoutUser', () => {
    const loggedInState: TAuthState = {
      error: null,
      isChecked: true,
      status: 'succeeded',
      user: { email: 'test@test.com', name: 'Test User' },
    };

    it('should handle pending', () => {
      const result = authSlice.reducer(loggedInState, {
        type: logoutUser.pending.type,
      });
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
    });

    it('should handle fulfilled', () => {
      const result = authSlice.reducer(loggedInState, {
        type: logoutUser.fulfilled.type,
      });
      expect(result.status).toBe('idle');
      expect(result.user).toBeNull();
    });

    it('should handle rejected', () => {
      const result = authSlice.reducer(loggedInState, {
        payload: 'Logout failed',
        type: logoutUser.rejected.type,
      });
      expect(result.status).toBe('failed');
      expect(result.error).toBe('Logout failed');
    });
  });

  describe('extraReducers - updateCurrentUser', () => {
    const loggedInState: TAuthState = {
      error: null,
      isChecked: true,
      status: 'succeeded',
      user: { email: 'test@test.com', name: 'Test User' },
    };

    it('should handle pending', () => {
      const result = authSlice.reducer(loggedInState, {
        type: updateCurrentUser.pending.type,
      });
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
    });

    it('should handle fulfilled', () => {
      const updatedUser = { email: 'updated@test.com', name: 'Updated User' };
      const result = authSlice.reducer(loggedInState, {
        payload: updatedUser,
        type: updateCurrentUser.fulfilled.type,
      });
      expect(result.status).toBe('succeeded');
      expect(result.user).toEqual(updatedUser);
    });

    it('should handle rejected', () => {
      const result = authSlice.reducer(loggedInState, {
        payload: 'Update failed',
        type: updateCurrentUser.rejected.type,
      });
      expect(result.status).toBe('failed');
      expect(result.error).toBe('Update failed');
    });
  });

  describe('extraReducers - forgotPassword', () => {
    it('should handle pending', () => {
      const result = authSlice.reducer(initialState, {
        type: forgotPassword.pending.type,
      });
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
    });

    it('should handle fulfilled', () => {
      const result = authSlice.reducer(initialState, {
        type: forgotPassword.fulfilled.type,
      });
      expect(result.status).toBe('succeeded');
    });

    it('should handle rejected', () => {
      const result = authSlice.reducer(initialState, {
        payload: 'Email not found',
        type: forgotPassword.rejected.type,
      });
      expect(result.status).toBe('failed');
      expect(result.error).toBe('Email not found');
    });
  });

  describe('extraReducers - resetPassword', () => {
    it('should handle pending', () => {
      const result = authSlice.reducer(initialState, {
        type: resetPassword.pending.type,
      });
      expect(result.status).toBe('pending');
      expect(result.error).toBeNull();
    });

    it('should handle fulfilled', () => {
      const result = authSlice.reducer(initialState, {
        type: resetPassword.fulfilled.type,
      });
      expect(result.status).toBe('succeeded');
    });

    it('should handle rejected', () => {
      const result = authSlice.reducer(initialState, {
        payload: 'Invalid token',
        type: resetPassword.rejected.type,
      });
      expect(result.status).toBe('failed');
      expect(result.error).toBe('Invalid token');
    });
  });
});
