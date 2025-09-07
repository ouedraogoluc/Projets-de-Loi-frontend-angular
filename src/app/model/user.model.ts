// models/user.model.ts
export interface User {
  id?: number | null;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone: string;
  structure_id: number;
  service_id: number;
  fonction: string;
  service: string; // Required by backend
  status: boolean;
  roles?: { id: number; name: string }[];
}
