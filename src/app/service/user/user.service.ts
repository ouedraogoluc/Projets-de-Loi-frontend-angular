import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, filter, tap } from 'rxjs/operators';
import { User } from '../../model/user.model';
import { environment } from '../environment';
import { Structure } from '../../model/structure.model';
import { Role } from '../../model/role.model';
import { Service } from '../../model/service.model';
import { getAuthHeaders } from '../../core/utils/auth-headers';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // Méthode pour récupérer le token depuis localStorage
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    console.log('token', token);

    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  // Récupérer tous les utilisateurs
  getUsersAll(): Observable<User[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<User[]>(`${this.apiUrl}/users`, { headers }).pipe(
      catchError((error) => {
        console.error(
          'Erreur lors de la récupération des utilisateurs:',
          error
        );
        return of([]);
      })
    );
  }

  // Récupérer un utilisateur par ID
  // Récupérer un utilisateur par ID
  getUserById(userId: number): Observable<User | null> {
    const headers = this.getAuthHeaders();
    // 🔍 Ajout d'un log pour voir l'URL et l'ID
    console.log(
      "📢 Requête API pour récupérer l'utilisateur :",
      `${this.apiUrl}/users/${userId}`
    );

    return this.http
      .get<User>(`${this.apiUrl}/users/${userId}`, { headers })
      .pipe(
        catchError((error) => {
          console.error(
            "❌ Erreur lors de la récupération de l'utilisateur:",
            error
          );
          return of(null);
        })
      );
  }

  createUser(data: User): Observable<any> {
    const headers = this.getAuthHeaders();
    console.log(
      '📤 Envoi des données utilisateur:',
      JSON.stringify(data, null, 2)
    ); // Log détaillé

    return this.http.post(`${this.apiUrl}/user`, data, { headers }).pipe(
      tap((response) => {
        console.log('✅ Utilisateur créé avec succès:', response);
      }),
      catchError((error) => {
        console.error("❌ Erreur lors de la création de l'utilisateur:", error);
        if (error.status === 422) {
          console.error('⚠️ Erreurs de validation:', error.error);
        }
        return of(null);
      })
    );
  }

  // createUser(user: User): Observable<User> {
  //   const headers = getAuthHeaders();
  //   console.log('📤 Envoi des données utilisateur:', user);
  //   return this.http.post<User>(this.apiUrl, user, { headers }).pipe(
  //     tap((response) => console.log('Utilisateur créé:', response)),
  //     catchError((error) => {
  //       console.error('Erreur création utilisateur:', error);
  //       return throwError(() => error);
  //     })
  //   );
  // }
  // Mettre à jour un utilisateur
  updateUser(user: User): Observable<any> {
    const headers = this.getAuthHeaders();
    console.log(
      '📤 Mise à jour des données utilisateur:',
      JSON.stringify(user, null, 2)
    );

    return this.http
      .put(`${this.apiUrl}/users/${user.id}`, user, { headers })
      .pipe(
        tap((response) => {
          console.log('✅ Utilisateur mis à jour avec succès:', response);
        }),
        catchError((error) => {
          console.error(
            "❌ Erreur lors de la mise à jour de l'utilisateur:",
            error
          );
          if (error.status === 422) {
            console.error('⚠️ Erreurs de validation:', error.error);
          }
          return of(null);
        })
      );
  }

  // Supprimer un utilisateur
  deleteUser(userId: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/users/${userId}`, { headers }).pipe(
      catchError((error) => {
        console.error("Erreur lors de la suppression de l'utilisateur:", error);
        return of(null);
      })
    );
  }

  // Vérifie si un utilisateur existe (Connexion)
  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la connexion:', error);
        return of(null);
      })
    );
  }

  getRoles(): Observable<Role[]> {
    const headers = this.getAuthHeaders();
    console.log('📢 Envoi de la requête pour récupérer les rôles...');
    return this.http.get<Role[]>(`${this.apiUrl}/roles`, { headers }).pipe(
      tap((roles) => console.log('✅ Rôles récupérés avec succès:', roles)),
      catchError((error) => {
        console.error('❌ Erreur lors de la récupération des rôles:', error);
        return of([]);
      })
    );
  }

  getStructures(): Observable<Structure[]> {
    const headers = this.getAuthHeaders();
    console.log('📢 Envoi de la requête pour récupérer les structures...');

    return this.http
      .get<Structure[]>(`${this.apiUrl}/structures`, { headers })
      .pipe(
        tap((structures) =>
          console.log('✅ Structures récupérées avec succès:', structures)
        ),
        catchError((error) => {
          console.error(
            '❌ Erreur lors de la récupération des structures:',
            error
          );
          return of([]);
        })
      );
  }



  getServices(): Observable<Service[]> {
    const headers = this.getAuthHeaders();
    console.log('📢 Envoi de la requête pour récupérer les services...');

    return this.http
      .get<Service[]>(`${this.apiUrl}/services`, { headers })
      .pipe(
        tap((services) =>
          console.log('✅ Services récupérés avec succès:', services)
        ),
        catchError((error) => {
          console.error(
            '❌ Erreur lors de la récupération des services:',
            error
          );
          return of([] as Service[]);
        })
      );
  }


  assignRoles(userId: number, roleIds: number[]): Observable<any> {
    const headers = this.getAuthHeaders();
    const payload = { role_ids: roleIds };

    console.log(
      '📢 Requête API pour assigner des rôles :',
      `${this.apiUrl}/users/${userId}/assign-roles`
    );
    console.log('📢 Payload:', payload);

    return this.http
      .post(`${this.apiUrl}/users/${userId}/assign-roles`, payload, { headers })
      .pipe(
        catchError((error) => {
          console.error("❌ Erreur lors de l'assignation des rôles:", error);
          console.error('❌ Server Response:', error.error);
          return of(null);
        })
      );
  }

  // Méthode pour déconnecter l'utilisateur
  logout(): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http.post(`${this.apiUrl}/logout`, {}, { headers }).pipe(
      tap(() => {
        // Supprimer le token du localStorage après la déconnexion
        localStorage.removeItem('token');
        console.log('✅ Utilisateur déconnecté avec succès');
      }),
      catchError((error) => {
        console.error('❌ Erreur lors de la déconnexion:', error);
        return of(null);
      })
    );
  }

  // user.service.ts

  generatePassword(userId: number): Observable<any> {
    const headers = this.getAuthHeaders();
    return this.http
      .post(`${this.apiUrl}/users/${userId}/generate-password`, {}, { headers })
      .pipe(
        catchError((error) => {
          console.error('Erreur lors de la génération du mot de passe:', error);
          return of(null);
        })
      );
  }

  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    const headers = this.getAuthHeaders().set(
      'Content-Type',
      'application/json'
    );
    const payload = { old_password: oldPassword, new_password: newPassword };

    return this.http
      .post(`${this.apiUrl}/change-password`, payload, { headers })
      .pipe(
        catchError((error) => {
          console.error('Erreur lors du changement de mot de passe:', error);
          return throwError(error);
        })
      );
  }

  // user.service.ts

  getCurrentUser(): Observable<User> {
    const headers = this.getAuthHeaders();
    return this.http.get<User | null>(`${this.apiUrl}/me`, { headers }).pipe(
      catchError((error) => {
        console.error(
          "Erreur lors de la récupération de l'utilisateur:",
          error
        );
        return of(null);
      }),
      filter((user): user is User => user !== null)
    );
  }


}
