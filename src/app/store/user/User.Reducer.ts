import { createReducer, on } from '@ngrx/store';
import { userState } from './User.State';
import {
  addUserSuc,
  deleteUser,
  deleteUserSuc,
  getUser,
  loadUserFail,
  loadUserSuc,
  updateUserSuc,
} from './User.Action';

const _userReducer = createReducer(
  userState,
  //
  on(loadUserSuc, (state, action) => {
    console.log('Reducer: loadUserSuc', action.list); // Log les données dans le reducer
    return {
      ...state,
      list: action.list,
      errormessage: '',
    };
  }),
  //
  on(loadUserFail, (state, action) => ({
    ...state,
    list: [],
    errormessage: action.errMsg,
  })),
  //
  on(deleteUserSuc, (state, action) => {
    const _newdata = state.list.filter((o) => o.id !== action.userId); // Supprimer l'utilisateur de la liste
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),
//
on(addUserSuc, (state, action) => {
  const _newdata = { ...action.data };
  return {
    ...state,
    list: [...state.list, _newdata], // Ajouter le nouvel utilisateur à la liste
    errormessage: '',
  };
}),
  //
  on(updateUserSuc, (state, action) => {
    const _newdata = state.list.map((o) => {
      return o.id === action.data.id ? action.data : o; // Mettre à jour l'utilisateur dans la liste
    });
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),
  //
  on(getUser, (state, action) => {
    let _newdata = state.list.find((o) => o.id === action.userId);
    if (_newdata == null) {
      _newdata = state.userobj;
    }
    return {
      ...state,
      userobj: _newdata,
    };
  })
);

export function userReducer(state: any, action: any) {
  return _userReducer(state, action);
}
