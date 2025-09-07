export interface Service {
  id?: number | null;
  structure_id: number;
  nom: string;
  code: string;
  structure?: { nom: string }; 
}
