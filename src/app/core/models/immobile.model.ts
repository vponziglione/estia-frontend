export interface Immobile {
  id?: number;
  indirizzo: string;
  identificativoCatastale?: string;
  zona: string;
  prezzo: number;
  tipo: string;
  stato: 'DISPONIBILE' | 'IN_TRATTATIVA' | 'VENDUTO' | 'AFFITTATO';
  numeroVani?: number;
  metriQuadri?: number;
  attivo?: boolean;
}
