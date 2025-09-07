import { createReducer, on } from '@ngrx/store';
import {
  addStructureSuc,
  deleteStructure,
  deleteStructureSuc,
  getStructure,
  loadStructureFail,
  loadStructureSuc,
  updateStructureSuc,
} from './Structure.Action';
import { structureState } from './Structure.State';

const _structureReducer = createReducer(
  structureState,
  on(loadStructureSuc, (state, action) => {
    console.log('Reducer: loadStructureSuc', action.list);
    return {
      ...state,
      list: action.list,
      errormessage: '',
    };
  }),
  on(loadStructureFail, (state, action) => ({
    ...state,
    list: [],
    errormessage: action.errMsg,
  })),
  on(deleteStructureSuc, (state, action) => {
    const _newdata = state.list.filter((o) => o.id !== action.structureId);
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),
  on(addStructureSuc, (state, action) => {
    const _newdata = { ...action.data };
    return {
      ...state,
      list: [...state.list, _newdata],
      errormessage: '',
    };
  }),
  on(updateStructureSuc, (state, action) => {
    const _newdata = state.list.map((o) => {
      return o.id === action.data.id ? action.data : o;
    });
    return {
      ...state,
      list: _newdata,
      errormessage: '',
    };
  }),
  on(getStructure, (state, action) => {
    let _newdata = state.list.find((o) => o.id === action.structureId);
    if (_newdata == null) {
      _newdata = state.structureobj;
    }
    return {
      ...state,
      structureobj: _newdata,
    };
  })
);

export function structureReducer(state: any, action: any) {
  return _structureReducer(state, action);
}
