import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login/login.component';
import { MainLayoutComponent } from './components/layout/main-layout/main-layout.component';
import { DashboardAdminComponent } from './components/dashboard/dashboard-admin/dashboard-admin.component';
import { EmployeeComponent } from './components/employee/employee.component';
import { SessionSettingsComponent } from './components/settings/session-settings/session-settings.component';
import { StructureSettingsComponent } from './components/settings/structure-settings/structure-settings.component';
import { UserSettingsComponent } from './components/settings/user-settings/user-settings.component';
import { RoleSettingsComponent } from './components/settings/role-settings/role-settings.component';
import { PermissionSettingsComponent } from './components/settings/permission-settings/permission-settings.component';
import { SettingsComponent } from './components/settings/settings/settings.component';
import { LoisComponent } from './components/documents/lois/lois.component';
import { AssignRolesComponent } from './components/settings/assign-roles/assign-roles.component';
import { AssignPermissionsComponent } from './components/settings/assign-permissions/assign-permissions.component';
import { ChangePasswordComponent } from './components/settings/user-settings/change-password/change-password.component';
import { ProfileComponent } from './components/settings/user-settings/profile/profile.component';
import { ServiceStructureComponent } from './components/settings/structure-settings/service-structure/service-structure.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  // Routes avec layout
  {
    path: '',
    component: MainLayoutComponent,
   canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardAdminComponent },
      { path: 'employee', component: EmployeeComponent },
      //gestions de l'utilsateurs
      { path: 'settings', component: SettingsComponent },
      { path: 'sessions', component: SessionSettingsComponent },
      { path: 'structures', component: StructureSettingsComponent },
      { path: 'structures/services', component: ServiceStructureComponent },
      { path: 'users', component: UserSettingsComponent },
      { path: 'roles', component: RoleSettingsComponent },
      { path: 'permissions', component: PermissionSettingsComponent },
      { path: 'users/:userId/assign-roles', component: AssignRolesComponent },
      { path: 'assign-permissions/:roleId', component: AssignPermissionsComponent },
      { path: 'change-password', component: ChangePasswordComponent },
      { path: 'profile', component: ProfileComponent },











      { path: 'lois', component: LoisComponent },
    ],
  },

  // Route par défaut si aucune route correspondante
  { path: '**', redirectTo: '/login' }
];
