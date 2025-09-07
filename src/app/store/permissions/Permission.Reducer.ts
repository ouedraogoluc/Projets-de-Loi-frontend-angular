import { createReducer, on } from '@ngrx/store';

import { permissionState } from './Permission.State';
import { addPermissionSuc, deletePermissionSuc, getPermission, loadPermissionFail, loadPermissionSuc, updatePermissionSuc } from './Permission.Action';

const _permissionReducer = createReducer(
  permissionState,
  on(loadPermissionSuc, (state, action) => ({
    ...state,
    list: action.list,
    errormessage: '',
  })),
  on(loadPermissionFail, (state, action) => ({
    ...state,
    list: [],
    errormessage: action.errMsg,
  })),
  on(deletePermissionSuc, (state, action) => {
    const _newdata = state.list.filter((o) => o.id != action.permId);
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),

  on(addPermissionSuc, (state, action) => {
    const _newdata = { ...action.data };
    return {
      ...state,
      list: [...state.list, _newdata],
      errormessage: '',
    };
  }),
  on(updatePermissionSuc, (state, action) => {
    const _newdata = state.list.map((o) => {
      return o.id === action.data.id ? action.data : o;
    });
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),
  on(getPermission, (state, action) => {
    let _newdata = state.list.find((o) => o.id === action.permId);
    if (_newdata == null) {
      _newdata = state.permissionobj;
    }
    return {
      ...state,
      permissionObj: _newdata,
    };
  })
);

export function permissionReducer(state: any, action: any) {
  return _permissionReducer(state, action);
}
