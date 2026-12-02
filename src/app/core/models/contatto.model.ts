export interface Contatto {
  id?: number;
  nome: string;
  telefono: string;
  codiceFiscale?: string;
  tipo: 'ACQUIRENTE' | 'VENDITORE' | 'AFFITTUARIO';
  budgetMin?: number;
  budgetMax?: number;
  zonaPreferita?: string;
  tipoImmobileCercato?: string;
  attivo?: boolean;
}
