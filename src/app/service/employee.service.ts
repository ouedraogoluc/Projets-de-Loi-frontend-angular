import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../model/Employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  apiURL = 'http://localhost:3000/employee';

  constructor(private http: HttpClient) {}

  getAllEmployees() {
    return this.http.get<Employee[]>(this.apiURL);
  }

  getEmployeeById(empId: number) {
    return this.http.get<Employee>(`${this.apiURL}/${empId}`);
  }

  createEmployee(data: Employee) {
    return this.http.post(this.apiURL, data);
  }

  updateEmployee(employee: Employee) {
    return this.http.put<Employee>(`${this.apiURL}/${employee.id}`, employee);
  }

  deleteEmployee(empId: number) {
    return this.http.delete<Employee>(`${this.apiURL}/${empId}`);
  }

}
