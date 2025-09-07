import { createAction, props } from '@ngrx/store';
import { Structure } from '../../model/structure.model';

export const LOAD_STRUCTURE = '[structure] getall';
export const LOAD_STRUCTURE_SUCCESS = '[structure] getall suc';
export const LOAD_STRUCTURE_FAIL = '[structure] getall fail';

export const DELETE_STRUCTURE = '[structure] delete';
export const DELETE_STRUCTURE_SUCC = '[structure] delete succ';

export const ADD_STRUCTURE = '[structure] add';
export const ADD_STRUCTURE_SUCC = '[structure] add succ';

export const UPDATE_STRUCTURE = '[structure] update';
export const UPDATE_STRUCTURE_SUCC = '[structure] update succ';

export const GET_STRUCTURE = '[structure] get structure';

export const loadStructure = createAction(LOAD_STRUCTURE);

export const loadStructureSuc = createAction(
  LOAD_STRUCTURE_SUCCESS,
  props<{ list: Structure[] }>()
);
export const loadStructureFail = createAction(
  LOAD_STRUCTURE_FAIL,
  props<{ errMsg: string }>()
);

export const deleteStructure = createAction(
  DELETE_STRUCTURE,
  props<{ structureId: number }>()
);
export const deleteStructureSuc = createAction(
  DELETE_STRUCTURE_SUCC,
  props<{ structureId: number }>()
);

export const addStructure = createAction(
  ADD_STRUCTURE,
  props<{ data: Structure }>()
);
export const addStructureSuc = createAction(
  ADD_STRUCTURE_SUCC,
  props<{ data: Structure }>()
);

export const updateStructure = createAction(
  UPDATE_STRUCTURE,
  props<{ data: Structure }>()
);
export const updateStructureSuc = createAction(
  UPDATE_STRUCTURE_SUCC,
  props<{ data: Structure }>()
);

export const getStructure = createAction(
  GET_STRUCTURE,
  props<{ structureId: number }>()
);

export const emptyAction = createAction('empty');