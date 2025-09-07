import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { exhaustMap, switchMap } from 'rxjs';
import { ofType as ngrxOfType } from '@ngrx/effects';
import { map, catchError, of } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { PermissionService } from '../../service/permission/permission.service';
import { addPermission, addPermissionSuc, deletePermission, deletePermissionSuc, loadPermission, loadPermissionFail, loadPermissionSuc, updatePermission, updatePermissionSuc } from './Permission.Action';
import { emptyAction } from '../Employee.Action';

@Injectable()
export class permissionEffect {
  actions$ = inject(Actions);
  permissionService = inject(PermissionService);
  toastr = inject(ToastrService);

  _loadPermission = createEffect(() =>
    this.actions$.pipe(
      ofType(loadPermission),
      exhaustMap(() => {
        return this.permissionService.getPermissionsAll().pipe(
          map((data) => {
            return loadPermissionSuc({ list: data });
          }),
          catchError((err) => of(loadPermissionFail({ errMsg: err.message })))
        );
      })
    )
  );

  _deletePermission = createEffect(() =>
    this.actions$.pipe(
      ofType(deletePermission),
      switchMap((action) => {
        return this.permissionService.deletePermission(action.permId).pipe(
          switchMap(() => {
            return of(deletePermissionSuc({ permId: action.permId }));
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _addPermission = createEffect(() =>
    this.actions$.pipe(
      ofType(addPermission),
      switchMap((action) => {
        return this.permissionService.createPermission(action.data).pipe(
          switchMap(() => {
            return of(
              addPermissionSuc({ data: action.data }),
              this.Showalert('Created Successfully.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _updatePermission = createEffect(() =>
    this.actions$.pipe(
      ofType(updatePermission),
      switchMap((action) => {
        return this.permissionService.updatePermission(action.data).pipe(
          switchMap(() => {
            return of(
              updatePermissionSuc({ data: action.data }),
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
