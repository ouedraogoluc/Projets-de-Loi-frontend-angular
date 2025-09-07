import { createFeatureSelector, createSelector } from "@ngrx/store";
import { PermissionModel } from "./Permission.Model";

const getPermissionState=createFeatureSelector<PermissionModel>('permission')

export const getPermissionList=createSelector(getPermissionState,(state)=>{
    return state.list;
})

export const selectedPermission=createSelector(getPermissionState,(state)=>{
    return state.permissionobj;
})

