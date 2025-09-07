import { createAction, props } from '@ngrx/store';
import { User } from '../../model/user.model';

export const LOAD_USER = '[user] getall';
export const LOAD_USER_SUCCESS = '[user] getall suc';
export const LOAD_USER_FAIL = '[user] getall fail';

export const DELETE_USER = '[user] delete';
export const DELETE_USER_SUCC = '[user] delete succ';

export const ADD_USER = '[user] add';
export const ADD_USER_SUCC = '[user] add succ';

export const UPDATE_USER = '[user] update';
export const UPDATE_USER_SUCC = '[user] update succ';

export const GET_USER = '[user] get user';

export const loadUser = createAction(LOAD_USER);

export const loadUserSuc = createAction(
  LOAD_USER_SUCCESS,
  props<{ list: User[] }>()
);
export const loadUserFail = createAction(
  LOAD_USER_FAIL,
  props<{ errMsg: string }>()
);

export const deleteUser = createAction(
  DELETE_USER,
  props<{ userId: number }>()
);
export const deleteUserSuc = createAction(
  DELETE_USER_SUCC,
  props<{ userId: number }>()
);

export const addUser = createAction(
  ADD_USER,
  props<{ data: User }>()
);
export const addUserSuc = createAction(
  ADD_USER_SUCC,
  props<{ data: User }>()
);

export const updateUser = createAction(
  UPDATE_USER,
  props<{ data: User }>()
);
export const updateUserSuc = createAction(
  UPDATE_USER_SUCC,
  props<{ data: User }>()
);

export const getUser = createAction(
  GET_USER,
  props<{ userId: number }>()
);

export const emptyAction = createAction('empty');
