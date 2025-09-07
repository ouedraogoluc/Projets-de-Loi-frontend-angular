import { User } from "../../model/user.model";

export interface UserModel {
  list: User[],
  errormessage: string,
  userobj:User
}