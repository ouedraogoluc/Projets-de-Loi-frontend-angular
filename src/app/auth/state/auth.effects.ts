import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { login, loginSuccess, loginFailure, checkAuth, logout } from './auth.actions';
import { Router } from '@angular/router';
import { UserService } from '../../service/user/user.service';

@Injectable()
export class AuthEffects {
  constructor(
    private actions$: Actions,
    private userService: UserService,
    private router: Router // Injecte le Router
  ) {}
  // Effet pour vérifier l'authentification au démarrage
  checkAuth$ = createEffect(() =>
    this.actions$.pipe(
      ofType(checkAuth),
      map(() => {
        const token = localStorage.getItem('token');
        if (token) {
          console.log('Token found - User is authenticated');
          return loginSuccess();
        } else {
          console.log('No token found - User is not authenticated');
          return logout();
        }
      })
    )
  );

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(login),
      switchMap((action) =>
        this.userService.login(action.email, action.password).pipe(
          map((response) => {
            if (response && response.token) {
              console.log('Login successful - Redirecting to dashboard');
              localStorage.setItem('token', response.token);
              localStorage.setItem('user', JSON.stringify(response.user));
              this.router.navigate(['/dashboard']);
              return loginSuccess();
            } else {
              throw new Error('Nom d\'utilisateur ou mot de passe incorrect');
            }
          }),
          catchError((error) => {
            console.error('Login failed:', error.message);
            return of(loginFailure({ error: error.message }));
          })
        )
      )
    )
  );
}