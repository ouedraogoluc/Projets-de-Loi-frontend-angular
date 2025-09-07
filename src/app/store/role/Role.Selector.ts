import { createFeatureSelector, createSelector } from "@ngrx/store";
import { RoleModel } from "./Role.Model";

const getRoleState=createFeatureSelector<RoleModel>('role')

export const getRoleList = createSelector(getRoleState, (state) => {
  return state.list;
});

export const selectRoleList = createSelector(getRoleState, (state) => {
  return state.roleobj;
});
