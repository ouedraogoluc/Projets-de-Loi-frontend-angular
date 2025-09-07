import { Permission } from "../../model/permission.model";

export interface PermissionModel {
  list: Permission[],
  errormessage: string,
  permissionobj:Permission
}