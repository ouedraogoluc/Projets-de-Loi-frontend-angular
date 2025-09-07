import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserModel } from "./User.Model";

const getUserState=createFeatureSelector<UserModel>('user')

export const getUserList = createSelector(getUserState, (state) => {
  return state.list; // Retourne la liste des utilisateurs
});

export const selectUserList = createSelector(getUserState, (state) => {
  return state.userobj; // Retourne l'objet utilisateur actuel
});