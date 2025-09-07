import { createAction, props } from '@ngrx/store';
import { Service } from '../../model/service.model';

export const loadService = createAction(
  '[Service] Load Services',
  props<{ page?: number }>()
);
export const loadServiceSuccess = createAction(
  '[Service] Load Services Success',
  props<{ services: Service[]; total?: number; currentPage?: number; lastPage?: number; perPage?: number }>()
);
export const loadServiceFailure = createAction(
  '[Service] Load Services Failure',
  props<{ error: any }>()
);

export const getService = createAction(
  '[Service] Get Service',
  props<{ serviceId: number }>()
);
export const getServiceSuccess = createAction(
  '[Service] Get Service Success',
  props<{ service: Service }>()
);
export const getServiceFailure = createAction(
  '[Service] Get Service Failure',
  props<{ error: any }>()
);

export const addService = createAction(
  '[Service] Add Service',
  props<{ data: Service }>()
);
export const addServiceSuccess = createAction(
  '[Service] Add Service Success',
  props<{ service: Service }>()
);
export const addServiceFailure = createAction(
  '[Service] Add Service Failure',
  props<{ error: any }>()
);

export const updateService = createAction(
  '[Service] Update Service',
  props<{ data: Service }>()
);
export const updateServiceSuccess = createAction(
  '[Service] Update Service Success',
  props<{ service: Service }>()
);
export const updateServiceFailure = createAction(
  '[Service] Update Service Failure',
  props<{ error: any }>()
);

export const deleteService = createAction(
  '[Service] Delete Service',
  props<{ serviceId: number }>()
);
export const deleteServiceSuccess = createAction(
  '[Service] Delete Service Success',
  props<{ serviceId: number }>()
);
export const deleteServiceFailure = createAction(
  '[Service] Delete Service Failure',
  props<{ error: any }>()
);

export const loadServiceByStructure = createAction(
  '[Service] Load Services By Structure',
  props<{ structureId: number; page: number }>()
);
