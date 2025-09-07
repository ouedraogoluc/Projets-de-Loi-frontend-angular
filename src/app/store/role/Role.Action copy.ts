// src/app/store/Role/Role.Action.ts
import { createAction, props } from '@ngrx/store';
import { Role } from '../../model/role.model';

// Actions existantes
export const LOAD_ROLE = '[role] getall';
export const LOAD_ROLE_SUCCESS = '[role] getall suc';
export const LOAD_ROLE_FAIL = '[role] getall fail';

export const DELETE_ROLE = '[role] delete';
export const DELETE_ROLE_SUCC = '[role] delete succ';

export const ADD_ROLE = '[role] add';
export const ADD_ROLE_SUCC = '[role] add succ';

export const UPDATE_ROLE = '[role] update';
export const UPDATE_ROLE_SUCC = '[role] update succ';

export const GET_ROLE = '[role] get role';

// Nouvelles actions pour l'assignation des permissions et des rôles
export const ASSIGN_PERMISSIONS = '[role] assign permissions';
export const ASSIGN_PERMISSIONS_SUCCESS = '[role] assign permissions success';
export const ASSIGN_PERMISSIONS_FAIL = '[role] assign permissions fail';

export const ASSIGN_ROLES = '[user] assign roles';
export const ASSIGN_ROLES_SUCCESS = '[user] assign roles success';
export const ASSIGN_ROLES_FAIL = '[user] assign roles fail';

// Actions existantes
export const loadRole = createAction(LOAD_ROLE);
export const loadRoleSuc = createAction(LOAD_ROLE_SUCCESS, props<{ list: Role[] }>());
export const loadRoleFail = createAction(LOAD_ROLE_FAIL, props<{ errMsg: string }>());

export const deleteRole = createAction(DELETE_ROLE, props<{ roleId: number }>());
export const deleteRoleSuc = createAction(DELETE_ROLE_SUCC, props<{ roleId: number }>());

export const addRole = createAction(ADD_ROLE, props<{ data: Role }>());
export const addRoleSuc = createAction(ADD_ROLE_SUCC, props<{ data: Role }>());

export const updateRole = createAction(UPDATE_ROLE, props<{ data: Role }>());
export const updateRoleSuc = createAction(UPDATE_ROLE_SUCC, props<{ data: Role }>());

export const getRole = createAction(GET_ROLE, props<{ roleId: number }>());

// Nouvelles actions
export const assignPermissions = createAction(
  ASSIGN_PERMISSIONS,
  props<{ roleId: number; permissionIds: number[] }>()
);

export const assignPermissionsSuccess = createAction(
  ASSIGN_PERMISSIONS_SUCCESS,
  props<{ role: Role }>()
);

export const assignPermissionsFail = createAction(
  ASSIGN_PERMISSIONS_FAIL,
  props<{ errMsg: string }>()
);

export const assignRoles = createAction(
  ASSIGN_ROLES,
  props<{ userId: number; roleIds: number[] }>()
);

export const assignRolesSuccess = createAction(
  ASSIGN_ROLES_SUCCESS,
  props<{ user: any }>() // Remplacez `any` par le type de votre modèle User si disponible
);

export const assignRolesFail = createAction(
  ASSIGN_ROLES_FAIL,
  props<{ errMsg: string }>()
);

export const emptyAction = createAction('empty');