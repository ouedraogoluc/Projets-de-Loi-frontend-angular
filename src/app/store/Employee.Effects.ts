import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EmployeeService } from '../service/employee.service';
import {
  addEmployee,
  addEmployeeSuc,
  deleteEmployee,
  deleteEmployeeSuc,
  emptyAction,
  loadEmployee,
  updateEmployee,
  updateEmployeeSuc,
} from './Employee.Action';
import { exhaustMap, switchMap } from 'rxjs';
import { ActionCreator } from '@ngrx/store';
import { TypedAction } from '@ngrx/store/src/models';
import { ofType as ngrxOfType } from '@ngrx/effects';
import { map, catchError, of } from 'rxjs';
import { loadEmployeeSuc, loadEmployeeFail } from './Employee.Action';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class empEffect {
  // constructor(private actions$: Actions, private empService: EmployeeService) { }
  actions$ = inject(Actions);
  empService = inject(EmployeeService);
  toastr = inject(ToastrService);

  _loadEmployee = createEffect(() =>
    this.actions$.pipe(
      ofType(loadEmployee),
      exhaustMap(() => {
        return this.empService.getAllEmployees().pipe(
          map((data) => {
            return loadEmployeeSuc({ list: data });
          }),
          catchError((err) => of(loadEmployeeFail({ errMsg: err.message })))
        );
      })
    )
  );

  _deleteEmployee = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteEmployee),
      switchMap((action) => {
        return this.empService.deleteEmployee(action.empId).pipe(
          switchMap((data) => {
            return of(deleteEmployeeSuc({ empId: action.empId }));
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _addEmployee = createEffect(() =>
    this.actions$.pipe(
      ofType(addEmployee),
      switchMap((action) => {
        return this.empService.createEmployee(action.data).pipe(
          switchMap((data) => {
            return of(
              addEmployeeSuc({ data: action.data }),
              this.Showalert('Created Successfully.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _updateEmployee = createEffect(() =>
    this.actions$.pipe(
      ofType(updateEmployee),
      switchMap((action) => {
        return this.empService.updateEmployee(action.data).pipe(
          switchMap((data) => {
            return of(
              updateEmployeeSuc({ data: action.data }),
              this.Showalert('Updated Successfully.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  Showalert(message: string, response: string) {
    if (response == 'pass') {
      this.toastr.success(message);
    } else {
      this.toastr.error(message);
    }
    return emptyAction();
  }
}
