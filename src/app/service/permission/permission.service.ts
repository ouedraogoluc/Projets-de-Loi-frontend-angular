import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Permission } from '../../model/permission.model';
import { environment } from '../environment';
import { getAuthHeaders } from '../../core/utils/auth-headers'; // Importez la fonction

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  private apiUrl = `${environment.apiUrl}/permissions`;

  constructor(private http: HttpClient) {}

  // Récupérer toutes les permissions
  getPermissionsAll(): Observable<Permission[]> {
    const headers = getAuthHeaders(); // Appel direct de la fonction
    return this.http.get<Permission[]>(this.apiUrl, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la récupération des permissions:', error);
        return of([]);
      })
    );
  }

  // Créer une nouvelle permission
  createPermission(data: Permission): Observable<Permission | null> {
    const headers = getAuthHeaders(); // Appel direct de la fonction
    return this.http.post<Permission>(this.apiUrl, data, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la création de la permission:', error);
        return of();
      })
    );
  }

  // Mettre à jour une permission
  updatePermission(data: Permission): Observable<Permission | null> {
    const headers = getAuthHeaders();
    return this.http.put<Permission>(`${this.apiUrl}/${data.id}`, data, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la mise à jour de la permission:', error);
        return of(null);
      })
    );
  }

  // Supprimer une permission
  deletePermission(permissionId: number): Observable<void> {
    const headers = getAuthHeaders(); // Appel direct de la fonction
    return this.http.delete<void>(`${this.apiUrl}/${permissionId}`, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la suppression de la permission:', error);
        return of();
      })
    );
  }

  
}
