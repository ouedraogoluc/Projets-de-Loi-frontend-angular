import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (state: AuthState) => {
    console.log('🔎 Sélecteur - isAuthenticated:', state.isAuthenticated);
    return state.isAuthenticated;
  }
);


export const selectAuthError = createSelector(
  selectAuthState,
  (state: AuthState) => state.error
);