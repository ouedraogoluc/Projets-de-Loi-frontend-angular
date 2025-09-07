import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap, mergeMap } from 'rxjs/operators';
import {
  loadService,
  loadServiceSuccess,
  loadServiceFailure,
  getService,
  getServiceSuccess,
  getServiceFailure,
  addService,
  addServiceSuccess,
  addServiceFailure,
  updateService,
  updateServiceSuccess,
  updateServiceFailure,
  deleteService,
  deleteServiceSuccess,
  deleteServiceFailure,
  loadServiceByStructure,
} from './service.action';
import { ServiceStructureService } from '../../service/structure/service-structure.service';

@Injectable()
export class ServiceEffects {
  constructor(
    private actions$: Actions,
    private serviceStructureService: ServiceStructureService
  ) {}

  loadServices$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadService),
      switchMap(({ page }) =>
        this.serviceStructureService.getServices(page || 1).pipe(
          map((response) => {
            console.log(`loadServices$ response for page ${page}:`, response);
            return loadServiceSuccess({
              services: response.data,
              total: response.meta.total,
              currentPage: response.meta.current_page,
              lastPage: response.meta.last_page,
              perPage: response.meta.per_page,
            });
          }),
          catchError((error) => {
            console.error(`loadServices$ error for page ${page}:`, error);
            const errorMessage = error.error?.message || 'An error occurred while loading services';
            return of(loadServiceFailure({ error: { ...error, message: errorMessage } }));
          })
        )
      )
    )
  );

  getService$ = createEffect(() =>
    this.actions$.pipe(
      ofType(getService),
      mergeMap(({ serviceId }) =>
        this.serviceStructureService.getService(serviceId).pipe(
          map((service) => getServiceSuccess({ service })),
          catchError((error) => {
            console.error(`getService$ error for serviceId ${serviceId}:`, error);
            const errorMessage = error.error?.message || 'An error occurred while fetching the service';
            return of(getServiceFailure({ error: { ...error, message: errorMessage } }));
          })
        )
      )
    )
  );

  addService$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addService),
      mergeMap(({ data }) =>
        this.serviceStructureService.createService(data).pipe(
          map((service) => addServiceSuccess({ service })),
          catchError((error) => {
            console.error(`addService$ error:`, error);
            const errorMessage = error.error?.message || 'An error occurred while creating the service';
            return of(addServiceFailure({ error: { ...error, message: errorMessage } }));
          })
        )
      )
    )
  );

  updateService$ = createEffect(() =>
    this.actions$.pipe(
      ofType(updateService),
      mergeMap(({ data }) =>
        this.serviceStructureService.updateService(data.id!, data).pipe(
          map((service) => updateServiceSuccess({ service })),
          catchError((error) => {
            console.error(`updateService$ error for serviceId ${data.id}:`, error);
            const errorMessage = error.error?.message || 'An error occurred while updating the service';
            return of(updateServiceFailure({ error: { ...error, message: errorMessage } }));
          })
        )
      )
    )
  );

  deleteService$ = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteService),
      mergeMap(({ serviceId }) =>
        this.serviceStructureService.deleteService(serviceId).pipe(
          map(() => deleteServiceSuccess({ serviceId })),
          catchError((error) => {
            console.error(`deleteService$ error for serviceId ${serviceId}:`, error);
            const errorMessage = error.error?.message || 'An error occurred while deleting the service';
            return of(deleteServiceFailure({ error: { ...error, message: errorMessage } }));
          })
        )
      )
    )
  );


  loadServicesByStructure$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadServiceByStructure),
    switchMap(({ structureId, page }) =>
      this.serviceStructureService.getServicesByStructure(structureId, page).pipe(
        map((response) =>
          loadServiceSuccess({
            services: response.data,
            total: response.meta.total,
            currentPage: response.meta.current_page,
            lastPage: response.meta.last_page,
            perPage: response.meta.per_page,
          })
        ),
        catchError((error) => of(loadServiceFailure({ error })))
      )
    )
  )
);
}
