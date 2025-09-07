import { Role } from "../../model/role.model";

export interface RoleModel {
  list: Role[],
  errormessage: string,
  roleobj:Role
}