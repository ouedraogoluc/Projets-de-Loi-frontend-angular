import { createReducer, on } from '@ngrx/store';
import { Service } from '../../model/service.model';
import { addServiceFailure, addServiceSuccess, deleteServiceFailure, deleteServiceSuccess, getServiceFailure, getServiceSuccess, loadServiceFailure, loadServiceSuccess, updateServiceSuccess, updateServiceFailure } from './service.action';

export interface ServiceState {
  services: Service[];
  selectedService: Service | null;
  total: number;
  currentPage: number;
  lastPage: number;
  perPage: number;
  error: any;
}

export const initialState: ServiceState = {
  services: [],
  selectedService: null,
  total: 0,
  currentPage: 1,
  lastPage: 1,
  perPage: 10,
  error: null,
};

export const serviceReducer = createReducer(
  initialState,
  on(loadServiceSuccess, (state, { services, total, currentPage, lastPage = 1, perPage }) => ({
    ...state,
    services,
    total: total ?? 0,
    currentPage: currentPage ?? 1,
    lastPage,
    perPage: perPage ?? 10,
    error: null,
  })),
  on(getServiceSuccess, (state, { service }) => ({
    ...state,
    selectedService: service,
    error: null,
  })),
  on(addServiceSuccess, (state, { service }) => ({
    ...state,
    services: [...state.services, service],
    error: null,
  })),
  on(updateServiceSuccess, (state, { service }) => ({
    ...state,
    services: state.services.map((s) => (s.id === service.id ? service : s)),
    selectedService: service,
    error: null,
  })),
  on(deleteServiceSuccess, (state, { serviceId }) => ({
    ...state,
    services: state.services.filter((s) => s.id !== serviceId),
    error: null,
  })),
  on(loadServiceFailure, getServiceFailure, addServiceFailure, updateServiceFailure, deleteServiceFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);
