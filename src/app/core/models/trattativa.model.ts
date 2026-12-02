import { Contatto } from './contatto.model';
import { Immobile } from './immobile.model';

export interface Trattativa {
  id?: number;
  contatto: Contatto;
  immobile: Immobile;
  stato: 'LEAD' | 'VISITA_FISSATA' | 'OFFERTA' | 'CHIUSA_POSITIVA' | 'CHIUSA_NEGATIVA';
  dataCreazione?: string;
  dataUltimoAggiornamento?: string;
}
