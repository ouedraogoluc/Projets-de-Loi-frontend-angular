import { createReducer, on } from '@ngrx/store';
import { loginSuccess, loginFailure, logout } from './auth.actions';

export interface AuthState {
  isAuthenticated: boolean;
  error: string | null;
}

export const initialState: AuthState = {
  isAuthenticated: false,
  error: null,
};

// auth.reducer.ts

export const authReducer = createReducer(
  initialState,
  on(loginSuccess, (state) => {
    console.log('🟢 Reducer - Login réussi, isAuthenticated passe à true');
    return { ...state, isAuthenticated: true, error: null };
  }),
  on(loginFailure, (state, { error }) => {
    console.log('🔴 Reducer - Login échoué:', error);
    return { ...state, error };
  }),
  on(logout, (state) => {
    console.log('⚠️ Reducer - Déconnexion');
    localStorage.removeItem('token'); // Supprimer le token lors de la déconnexion
    localStorage.removeItem('user'); // Supprimer les données utilisateur
    return { ...state, isAuthenticated: false, error: null };
  })
);
