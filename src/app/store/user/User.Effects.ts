import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { exhaustMap, switchMap } from 'rxjs';
import { ActionCreator } from '@ngrx/store';
import { TypedAction } from '@ngrx/store/src/models';
import { ofType as ngrxOfType } from '@ngrx/effects';
import { map, catchError, of } from 'rxjs';
import {
  loadUser,
  loadUserSuc,
  loadUserFail,
  deleteUser,
  deleteUserSuc,
  addUser,
  updateUser,
  updateUserSuc,
  emptyAction,
  addUserSuc,
} from './User.Action';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../service/user/user.service';

@Injectable()
export class UserEffects {
  // constructor(private actions$: Actions, private empService: EmployeeService) { }
  actions$ = inject(Actions);
  userService = inject(UserService);
  toastr = inject(ToastrService);

  _loadUser = createEffect(() =>
    this.actions$.pipe(
      ofType(loadUser),
      exhaustMap(() => {
        console.log('Déclenchement de l\'action loadUser...');

        return this.userService.getUsersAll().pipe(
          map((data) => {
            console.log('Réponse de l\'API:', data);
            return loadUserSuc({ list: data });
          }),
          catchError((err) => {
            console.error('Erreur de l\'API:', err);
            return of(loadUserFail({ errMsg: err.message }));
          })
        );
      })
    )
  );



  _addUser = createEffect(() =>
    this.actions$.pipe(
      ofType(addUser),
      switchMap((action) => {
        return this.userService.createUser(action.data).pipe(
          switchMap((data) => {
            return of(
              addUserSuc({ data: action.data }), // Dispatch addUserSuc avec l'utilisateur créé
              this.Showalert('Utilisateur créé avec succès.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );


  _updateUser = createEffect(() =>
    this.actions$.pipe(
      ofType(updateUser),
      switchMap((action) => {
        return this.userService.updateUser(action.data).pipe(
          switchMap((data) => {
            return of(
              updateUserSuc({ data: data }), // Dispatch updateUserSuc avec l'utilisateur mis à jour
              this.Showalert('Utilisateur mis à jour avec succès.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _deleteUser = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteUser),
      switchMap((action) => {
        return this.userService.deleteUser(action.userId).pipe(
          switchMap(() => {
            return of(
              deleteUserSuc({ userId: action.userId }), // Dispatch deleteUserSuc avec l'ID de l'utilisateur supprimé
              this.Showalert('Utilisateur supprimé avec succès.', 'pass')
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
