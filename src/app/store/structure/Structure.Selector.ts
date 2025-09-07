import { createFeatureSelector, createSelector } from "@ngrx/store";
import { StructureModel } from "./Structure.Model";

const getStructureState=createFeatureSelector<StructureModel>('structure')

export const getStructureList = createSelector(getStructureState, (state) => {
  return state.list;
});

export const selectStructureList = createSelector(getStructureState, (state) => {
  return state.structureobj;
});
