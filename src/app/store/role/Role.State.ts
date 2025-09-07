import { RoleModel } from "./Role.Model";

export const roleState: RoleModel = {
  list: [],
  errormessage: "",
  roleobj: {
    id: null,
    name: "",
    permissions: [],
  },
};
