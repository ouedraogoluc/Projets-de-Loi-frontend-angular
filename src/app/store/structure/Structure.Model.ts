import { Structure } from "../../model/structure.model";

export interface StructureModel {
  list: Structure[],
  errormessage: string,
  structureobj:Structure
}