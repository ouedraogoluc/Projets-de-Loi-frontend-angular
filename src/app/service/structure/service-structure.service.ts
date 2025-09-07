import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Service } from '../../model/service.model';
import { environment } from '../environment';
import { getAuthHeaders } from '../../core/utils/auth-headers';

@Injectable({
  providedIn: 'root',
})
export class ServiceStructureService {
  private apiUrl = `${environment.apiUrl}/services`;

  constructor(private http: HttpClient) {}

  // Get all services (paginated)
  getServices(page: number = 1): Observable<{ data: Service[], meta: { total: number, current_page: number, last_page: number, per_page: number } }> {
    const headers = getAuthHeaders();
    const url = `${this.apiUrl}?page=${page}`;
    return this.http.get<any>(url, { headers }).pipe(
      map((response) => {
        if (Array.isArray(response)) {
          return {
            data: response,
            meta: {
              total: response.length,
              current_page: page,
              last_page: Math.ceil(response.length / 10),
              per_page: 10,
            },
          };
        } else if (response && Array.isArray(response.data) && response.meta) {
          return response;
        } else {
          console.warn(`Unexpected response structure for services (page ${page}):`, response);
          throw new Error('Invalid response structure from API');
        }
      }),
      tap((normalizedResponse) => {
        console.log(`Normalized response for services (page ${page}):`, normalizedResponse);
        console.log(`Successfully retrieved services, page ${page}: ${normalizedResponse.data.length} services, total ${normalizedResponse.meta.total}`);
      }),
      catchError((error) => {
        console.error(`Error retrieving services, page ${page}:`, {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          error: error.error,
        });
        return throwError(() => error);
      })
    );
  }

  // Get services by structure (paginated)
  getServicesByStructure(structureId: number, page: number = 1): Observable<{ data: Service[], meta: { total: number, current_page: number, last_page: number, per_page: number } }> {
    const headers = getAuthHeaders();
    const url = `${this.apiUrl}/structure/${structureId}/services?page=${page}`;
    return this.http.get<any>(url, { headers }).pipe(
      map((response) => {
        if (Array.isArray(response)) {
          return {
            data: response,
            meta: {
              total: response.length,
              current_page: page,
              last_page: Math.ceil(response.length / 10),
              per_page: 10,
            },
          };
        } else if (response && Array.isArray(response.data) && response.meta) {
          return response;
        } else {
          console.warn(`Unexpected response structure for services (structure ${structureId}, page ${page}):`, response);
          throw new Error('Invalid response structure from API');
        }
      }),
      tap((normalizedResponse) => {
        console.log(`Normalized response for services (structure ${structureId}, page ${page}):`, normalizedResponse);
        console.log(`Successfully retrieved services for structure ${structureId}, page ${page}: ${normalizedResponse.data.length} services, total ${normalizedResponse.meta.total}`);
      }),
      catchError((error) => {
        console.error(`Error retrieving services for structure ${structureId}, page ${page}:`, {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          error: error.error,
        });
        return throwError(() => error);
      })
    );
  }

  // Get a single service
  getService(serviceId: number): Observable<Service> {
    const headers = getAuthHeaders();
    const url = `${this.apiUrl}/${serviceId}`;
    return this.http.get<Service>(url, { headers }).pipe(
      tap((service) => {
        console.log(`Successfully retrieved service ${serviceId}:`, service);
      }),
      catchError((error) => {
        console.error(`Error retrieving service ${serviceId}:`, {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          error: error.error,
        });
        return throwError(() => error);
      })
    );
  }

  // Create a new service
  createService(service: Service): Observable<Service> {
    const headers = getAuthHeaders();
    return this.http.post<Service>(this.apiUrl, service, { headers }).pipe(
      tap((createdService) => {
        console.log(`Successfully created service:`, createdService);
      }),
      catchError((error) => {
        console.error(`Error creating service:`, {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          error: error.error,
        });
        return throwError(() => error);
      })
    );
  }

  // Update an existing service
  updateService(serviceId: number, service: Service): Observable<Service> {
    const headers = getAuthHeaders();
    const url = `${this.apiUrl}/${serviceId}`;
    return this.http.put<Service>(url, service, { headers }).pipe(
      tap((updatedService) => {
        console.log(`Successfully updated service ${serviceId}:`, updatedService);
      }),
      catchError((error) => {
        console.error(`Error updating service ${serviceId}:`, {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          error: error.error,
        });
        return throwError(() => error);
      })
    );
  }

  // Delete a service
  deleteService(serviceId: number): Observable<void> {
    const headers = getAuthHeaders();
    const url = `${this.apiUrl}/${serviceId}`;
    return this.http.delete<void>(url, { headers }).pipe(
      tap(() => {
        console.log(`Successfully deleted service ${serviceId}`);
      }),
      catchError((error) => {
        console.error(`Error deleting service ${serviceId}:`, {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          error: error.error,
        });
        return throwError(() => error);
      })
    );
  }
}
