
export  interface Role {
  id?: number | null;
  name:string,
  permissions: { id: number; name: string ,description:string}[];
}

