import { HttpHeaders } from '@angular/common/http';

export function getAuthHeaders(): HttpHeaders {
  const token = localStorage.getItem('token');
  console.log('Token:', token); 
  return new HttpHeaders().set('Authorization', `Bearer ${token}`);
}