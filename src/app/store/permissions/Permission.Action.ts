import { createAction, props } from "@ngrx/store";
import { Permission } from "../../model/permission.model";

export const LOAD_PERMISSION = '[permission] getall'
export const LOAD_PERMISSION_SUCCESS = 'permission getall suc'
export const LOAD_PERMISSION_FAIL = 'permission getall fail'

export const DELETE_PERMISSION = '[permission] delete'
export const DELETE_PERMISSION_SUCC = '[permission] delete succ'

export const ADD_PERMISSION = '[permission] add'
export const ADD_PERMISSION_SUCC = '[permission] add succ'

export const UPDATE_PERMISSION = '[permission] update'
export const UPDATE_PERMISSION_SUCC = '[permission] update succ'

export const GET_PERMISSION = '[permission] get permission'

export const loadPermission = createAction(LOAD_PERMISSION)

export const loadPermissionSuc = createAction(LOAD_PERMISSION_SUCCESS, props<{ list: Permission[] }>())
export const loadPermissionFail = createAction(LOAD_PERMISSION_FAIL, props<{ errMsg: string }>())

export const deletePermission = createAction(DELETE_PERMISSION, props<{ permId: number }>())
export const deletePermissionSuc = createAction(DELETE_PERMISSION_SUCC, props<{ permId: number }>())

export const addPermission = createAction(ADD_PERMISSION, props<{ data: Permission }>())
export const addPermissionSuc = createAction(ADD_PERMISSION_SUCC, props<{ data: Permission }>())

export const updatePermission = createAction(UPDATE_PERMISSION, props<{ data: Permission }>())
export const updatePermissionSuc = createAction(UPDATE_PERMISSION_SUCC, props<{ data: Permission }>())

export const getPermission = createAction(GET_PERMISSION, props<{ permId: number }>())

export const emptyAction = createAction('empty')
