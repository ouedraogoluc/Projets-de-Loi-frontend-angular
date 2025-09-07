import { createReducer, on } from '@ngrx/store';
import {
  addRoleSuc,
  assignPermissionsSuccess,
  assignRolesSuccess,
  deleteRole,
  deleteRoleSuc,
  getRole,
  loadRoleFail,
  loadRoleSuc,
  updateRoleSuc,
} from './Role.Action';
import { roleState } from './Role.State';

const _roleReducer = createReducer(
  roleState,
  on(loadRoleSuc, (state, action) => {
    return {
      ...state,
      list: action.list,
      errormessage: '',
    };
  }),
  on(loadRoleFail, (state, action) => ({
    ...state,
    list: [],
    errormessage: action.errMsg,
  })),
  on(deleteRoleSuc, (state, action) => {
    const _newdata = state.list.filter((o) => o.id !== action.roleId);
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),
  on(addRoleSuc, (state, action) => {
    const _newdata = { ...action.data };
    return {
      ...state,
      list: [...state.list, _newdata],
      errormessage: '',
    };
  }),
  on(updateRoleSuc, (state, action) => {
    const _newdata = state.list.map((o) => {
      return o.id === action.data.id ? action.data : o;
    });
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),
  on(getRole, (state, action) => {
    let _newdata = state.list.find((o) => o.id === action.roleId);
    if (_newdata == null) {
      _newdata = state.roleobj;
    }
    return {
      ...state,
      roleobj: _newdata,
    };
  }),


  on(assignPermissionsSuccess, (state, action) => {
    const updatedList = state.list.map((role) =>
      role.id === action.role.id ? action.role : role
    );
    return {
      ...state,
      list: updatedList,
    };
  }),
  on(assignRolesSuccess, (state, action) => {
    // Mettez à jour l'état si nécessaire (par exemple, si vous stockez les utilisateurs dans le store)
    return {
      ...state,
    };
  })

);

export function roleReducer(state: any, action: any) {
  return _roleReducer(state, action);
}