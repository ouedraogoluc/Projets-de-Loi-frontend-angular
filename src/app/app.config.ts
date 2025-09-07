import { ApplicationConfig, isDevMode, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideRouterStore } from '@ngrx/router-store';
import { authReducer } from './auth/state/auth.reducer';
import { AuthEffects } from './auth/state/auth.effects';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { employeeReducer } from './store/Employee.Reducer';
import { userReducer } from './store/user/User.Reducer';
import { UserEffects } from './store/user/User.Effects';
import { StructureEffects } from './store/structure/Structure.Effects';
import { structureReducer } from './store/structure/Structure.Reducer';
import { roleReducer } from './store/role/User.Reducer';
import { RoleEffects } from './store/role/Role.Effects';
import { empEffect } from './store/Employee.Effects';
import { permissionReducer } from './store/permissions/Permission.Reducer';
import { permissionEffect } from './store/permissions/Permission.Effects';
import { serviceReducer } from './store/service-structure/service.reducer';
import { ServiceEffects } from './store/service-structure/service.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimationsAsync(),
    provideHttpClient(),
    provideToastr(),
    provideStore({
       auth: authReducer,
       emp: employeeReducer,
       user:userReducer,
       structure:structureReducer,
       role:roleReducer,
       permission:permissionReducer,
       services:serviceReducer

       }),
       provideEffects([AuthEffects, UserEffects,StructureEffects,RoleEffects,empEffect,permissionEffect,ServiceEffects]),
       provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    provideRouterStore(),
    provideCharts(withDefaultRegisterables()),
  ],
};
