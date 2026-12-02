export interface Appuntamento {
  id?: number;
  titolo: string;
  dataOra: string; // ISO string, es. "2026-09-25T15:00:00"
  descrizione?: string;
  contatto?: { id: number; nome: string };
}
