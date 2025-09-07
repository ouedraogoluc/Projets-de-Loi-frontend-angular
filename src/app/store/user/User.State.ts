import { UserModel } from "./User.Model";

export const userState: UserModel = {
  list: [],
  errormessage: "",
  userobj: {
    id: 0,
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    phone: "",
    structure_id:0,
    service_id: 0,
    status: false,
    fonction: "",
    service: "",
},
};
