import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { exhaustMap, switchMap } from 'rxjs';
import { map, catchError, of } from 'rxjs';
import {
  loadRole,
  loadRoleSuc,
  loadRoleFail,
  deleteRole,
  deleteRoleSuc,
  addRole,
  updateRole,
  updateRoleSuc,
  emptyAction,
  addRoleSuc,
  assignPermissions,
  assignPermissionsSuccess,
  assignPermissionsFail,
  assignRoles,
  assignRolesSuccess,
  assignRolesFail,
} from './Role.Action';
import { ToastrService } from 'ngx-toastr';
import { RoleService } from '../../service/role/role.service';
import { UserService } from '../../service/user/user.service';

@Injectable()
export class RoleEffects {
  actions$ = inject(Actions);
  roleService = inject(RoleService);
  userService = inject(UserService);
  toastr = inject(ToastrService);

  _loadRole = createEffect(() =>
    this.actions$.pipe(
      ofType(loadRole),
      exhaustMap(() => {
        return this.roleService.getRolesAll().pipe(
          map((data) => {
            return loadRoleSuc({ list: data });
          }),
          catchError((err) => {
            return of(loadRoleFail({ errMsg: err.message }));
          })
        );
      })
    )
  );

  _addRole = createEffect(() =>
    this.actions$.pipe(
      ofType(addRole),
      switchMap((action) => {
        return this.roleService.createRole(action.data).pipe(
          switchMap((data) => {
            return of(
              addRoleSuc({ data: action.data }),
              this.Showalert('Rôle créé avec succès.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _updateRole = createEffect(() =>
    this.actions$.pipe(
      ofType(updateRole),
      switchMap((action) => {
        return this.roleService.updateRole(action.data).pipe(
          switchMap((data) => {
            return of(
              updateRoleSuc({ data: data! }),
              this.Showalert('Rôle mis à jour avec succès.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _deleteRole = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteRole),
      switchMap((action) => {
        return this.roleService.deleteRole(action.roleId).pipe(
          switchMap(() => {
            return of(
              deleteRoleSuc({ roleId: action.roleId }),
              this.Showalert('Rôle supprimé avec succès.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );


   // Effet pour assigner des permissions à un rôle
   _assignPermissions = createEffect(() =>
    this.actions$.pipe(
      ofType(assignPermissions),
      switchMap((action) => {
        return this.roleService.assignPermissions(action.roleId, action.permissionIds).pipe(
          map((role) => {
            return assignPermissionsSuccess({ role });
          }),
          catchError((err) => {
            return of(assignPermissionsFail({ errMsg: err.message }));
          })
        );
      })
    )
  );

  // Effet pour assigner des rôles à un utilisateur
  _assignRoles = createEffect(() =>
    this.actions$.pipe(
      ofType(assignRoles),
      switchMap((action) => {
        return this.userService.assignRoles(action.userId, action.roleIds).pipe(
          map((user) => {
            return assignRolesSuccess({ user });
          }),
          catchError((err) => {
            return of(assignRolesFail({ errMsg: err.message }));
          })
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