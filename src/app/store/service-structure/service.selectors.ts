import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ServiceState } from './service.reducer';

export const selectServiceState = createFeatureSelector<ServiceState>('services');
export const selectServiceList = createSelector(selectServiceState, (state) => state.services);
export const selectSelectedService = createSelector(selectServiceState, (state) => state.selectedService);
export const selectServiceTotal = createSelector(selectServiceState, (state) => state.total);
export const selectServiceCurrentPage = createSelector(selectServiceState, (state) => state.currentPage);
export const selectServiceLastPage = createSelector(selectServiceState, (state) => state.lastPage);
export const selectServiceError = createSelector(selectServiceState, (state) => state.error);
export const selectServicePerPage = createSelector(selectServiceState, (state) => state.perPage);
