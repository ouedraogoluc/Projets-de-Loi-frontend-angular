import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Structure } from '../../model/structure.model';
import { environment } from '../environment';
import { getAuthHeaders } from '../../core/utils/auth-headers'; // Importez la fonction

@Injectable({
  providedIn: 'root',
})
export class StructureService {
  private apiUrl = `${environment.apiUrl}/structures`;

  constructor(private http: HttpClient) {}

  // Récupérer toutes les structures
  getStructuresAll(): Observable<Structure[]> {
    const headers = getAuthHeaders(); // Appel direct de la fonction
    return this.http.get<Structure[]>(this.apiUrl, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la récupération des structures:', error);
        return of([]);
      })
    );
  }

  // Créer une nouvelle structure
  createStructure(data: Structure): Observable<Structure | null> {
    const headers = getAuthHeaders(); // Appel direct de la fonction
    return this.http.post<Structure>(this.apiUrl, data, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la création de la structure:', error);
        return of();
      })
    );
  }

  // Mettre à jour une structure
  updateStructure(data: Structure): Observable<Structure | null> {
    const headers = getAuthHeaders();
    return this.http.put<Structure>(`${this.apiUrl}/${data.id}`, data, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la mise à jour de la structure:', error);
        return of(null);
      })
    );
  }

  // Supprimer une structure
  deleteStructure(structureId: number): Observable<void> {
    const headers = getAuthHeaders(); // Appel direct de la fonction
    return this.http.delete<void>(`${this.apiUrl}/${structureId}`, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur lors de la suppression de la structure:', error);
        return of();
      })
    );
  }
}