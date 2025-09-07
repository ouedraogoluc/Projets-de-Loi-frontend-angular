import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { exhaustMap, switchMap } from 'rxjs';
import { map, catchError, of } from 'rxjs';
import {
  loadStructure,
  loadStructureSuc,
  loadStructureFail,
  deleteStructure,
  deleteStructureSuc,
  addStructure,
  updateStructure,
  updateStructureSuc,
  emptyAction,
  addStructureSuc,
} from './Structure.Action';
import { ToastrService } from 'ngx-toastr';
import { StructureService } from '../../service/structure/structure.service';

@Injectable()
export class StructureEffects {
  actions$ = inject(Actions);
  structureService = inject(StructureService);
  toastr = inject(ToastrService);

  _loadStructure = createEffect(() =>
    this.actions$.pipe(
      ofType(loadStructure),
      exhaustMap(() => {
        console.log('Déclenchement de l\'action loadStructure...');
        return this.structureService.getStructuresAll().pipe(
          map((data) => {
            console.log('Réponse de l\'API structure:', data);
            return loadStructureSuc({ list: data });
          }),
          catchError((err) => {
            console.error('Erreur de l\'API:', err);
            return of(loadStructureFail({ errMsg: err.message }));
          })
        );
      })
    )
  );

  _addStructure = createEffect(() =>
    this.actions$.pipe(
      ofType(addStructure),
      switchMap((action) => {
        return this.structureService.createStructure(action.data).pipe(
          switchMap((data) => {
            return of(
              addStructureSuc({ data: action.data }),
              this.Showalert('Structure créée avec succès.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _updateStructure = createEffect(() =>
    this.actions$.pipe(
      ofType(updateStructure),
      switchMap((action) => {
        return this.structureService.updateStructure(action.data).pipe(
          switchMap((data) => {
            return of(
              updateStructureSuc({ data: data! }),
              this.Showalert('Structure mise à jour avec succès.', 'pass')
            );
          }),
          catchError((err) => of(this.Showalert(err.message, 'fail')))
        );
      })
    )
  );

  _deleteStructure = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteStructure),
      switchMap((action) => {
        return this.structureService.deleteStructure(action.structureId).pipe(
          switchMap(() => {
            return of(
              deleteStructureSuc({ structureId: action.structureId }),
              this.Showalert('Structure supprimée avec succès.', 'pass')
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