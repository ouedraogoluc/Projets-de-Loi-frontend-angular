import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Role } from '../../model/role.model';
import { environment } from '../environment';
import { getAuthHeaders } from '../../core/utils/auth-headers';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private apiUrl = `${environment.apiUrl}/roles`;

  constructor(private http: HttpClient) {}

  getRolesAll(): Observable<Role[]> {
    const headers = getAuthHeaders();
    return this.http.get<Role[]>(this.apiUrl, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la récupération des rôles:', error);
        return of([]);
      })
    );
  }

  createRole(data: Role): Observable<Role | null> {
    const headers = getAuthHeaders();
    return this.http.post<Role>(this.apiUrl, data, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la création du rôle:', error);
        return of(null);
      })
    );
  }

  updateRole(data: Role): Observable<Role | null> {
    const headers = getAuthHeaders();
    return this.http
      .put<Role>(`${this.apiUrl}/${data.id}`, data, { headers })
      .pipe(
        catchError((error) => {
          console.error('Erreur lors de la mise à jour du rôle:', error);
          return of(null);
        })
      );
  }

  deleteRole(roleId: number): Observable<void> {
    const headers = getAuthHeaders();
    return this.http.delete<void>(`${this.apiUrl}/${roleId}`, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la suppression du rôle:', error);
        return of();
      })
    );
  }

  // Assigner des permissions à un rôle
  assignPermissions(roleId: number, permissionIds: number[]): Observable<any> {
    const headers = getAuthHeaders();
    return this.http
      .post(
        `${this.apiUrl}/${roleId}/assign-permissions`,
        { permission_ids: permissionIds },
        { headers }
      )
      .pipe(
        catchError((error) => {
          console.error("Erreur lors de l'assignation des permissions:", error);
          return of(null);
        })
      );
  }




  getRoleById(roleId: number): Observable<Role | null> {
    const headers = getAuthHeaders();
    return this.http.get<Role>(`${this.apiUrl}/${roleId}`, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la récupération du rôle:', error);
        return of(null);
      })
    );
  }

}
