import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { selectIsAuthenticated } from './state/auth.selectors';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private store: Store, private router: Router) {}

  canActivate() {
    return this.store.select(selectIsAuthenticated).pipe(
      take(1),
      map((isAuthenticated) => {
        console.log('🔍 AuthGuard - isAuthenticated:', isAuthenticated);
        if (!isAuthenticated) {
          console.warn('🚫 Non authentifié - Redirection vers /login');
          this.router.navigate(['/login']);
          return false;
        }
        console.log('✅ Authentifié - Accès autorisé');
        return true;
      })
    );
  }

}
