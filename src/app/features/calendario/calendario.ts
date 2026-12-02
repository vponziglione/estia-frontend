import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppuntamentoService } from '../../core/services/appuntamento.service';
import { ContattoService } from '../../core/services/contatto.service';
import { Appuntamento } from '../../core/models/appuntamento.model';
import { Contatto } from '../../core/models/contatto.model';

interface GiornoCalendario {
  data: Date;
  numero: number;
  fuoriMese: boolean;
  oggi: boolean;
  appuntamenti: Appuntamento[];
}

@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './calendario.html',
  styleUrl: './calendario.css',
})
export class CalendarioComponent implements OnInit {
  meseCorrente = signal(new Date());
  giorni = signal<GiornoCalendario[]>([]);
  giornoSelezionato = signal<Date | null>(null);

  tuttiGliAppuntamenti = signal<Appuntamento[]>([]);
  contatti = signal<Contatto[]>([]);

  mostraForm = signal(false);
  nuovoTitolo = '';
  nuovaOra = '09:00';
  nuovaDescrizione = '';
  nuovoContattoId: number | null = null;
  errore = signal<string | null>(null);

  nomiMesi = [
    'Gennaio',
    'Febbraio',
    'Marzo',
    'Aprile',
    'Maggio',
    'Giugno',
    'Luglio',
    'Agosto',
    'Settembre',
    'Ottobre',
    'Novembre',
    'Dicembre',
  ];
  nomiGiorni = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];

  constructor(
    private appuntamentoService: AppuntamentoService,
    private contattoService: ContattoService,
  ) {}

  ngOnInit(): void {
    this.caricaAppuntamenti();
    this.contattoService.trovaTutti().subscribe({
      next: (dati) => this.contatti.set(dati),
    });
  }

  caricaAppuntamenti(): void {
    this.appuntamentoService.trovaTutti().subscribe({
      next: (dati) => {
        this.tuttiGliAppuntamenti.set(dati);
        this.generaGriglia();
      },
    });
  }

  generaGriglia(): void {
    const mese = this.meseCorrente();
    const anno = mese.getFullYear();
    const meseIndice = mese.getMonth();

    const primoGiorno = new Date(anno, meseIndice, 1);
    // Lunedì = 0 invece della convenzione JS (Domenica = 0)
    const offset = (primoGiorno.getDay() + 6) % 7;
    const inizioGriglia = new Date(anno, meseIndice, 1 - offset);

    const oggi = new Date();
    const giorni: GiornoCalendario[] = [];

    for (let i = 0; i < 42; i++) {
      const data = new Date(inizioGriglia);
      data.setDate(inizioGriglia.getDate() + i);

      giorni.push({
        data,
        numero: data.getDate(),
        fuoriMese: data.getMonth() !== meseIndice,
        oggi: data.toDateString() === oggi.toDateString(),
        appuntamenti: this.appuntamentiDelGiorno(data),
      });
    }

    this.giorni.set(giorni);
  }

  private appuntamentiDelGiorno(data: Date): Appuntamento[] {
    return this.tuttiGliAppuntamenti()
      .filter((a) => new Date(a.dataOra).toDateString() === data.toDateString())
      .sort((a, b) => new Date(a.dataOra).getTime() - new Date(b.dataOra).getTime());
  }

  meseIndietro(): void {
    const m = new Date(this.meseCorrente());
    m.setMonth(m.getMonth() - 1);
    this.meseCorrente.set(m);
    this.generaGriglia();
  }

  meseAvanti(): void {
    const m = new Date(this.meseCorrente());
    m.setMonth(m.getMonth() + 1);
    this.meseCorrente.set(m);
    this.generaGriglia();
  }

  selezionaGiorno(giorno: GiornoCalendario): void {
    this.giornoSelezionato.set(giorno.data);
    this.mostraForm.set(false);
  }

  apriForm(): void {
    this.errore.set(null);
    this.nuovoTitolo = '';
    this.nuovaOra = '09:00';
    this.nuovaDescrizione = '';
    this.nuovoContattoId = null;
    this.mostraForm.set(true);
  }

  salvaAppuntamento(): void {
    const giorno = this.giornoSelezionato();
    if (!giorno || !this.nuovoTitolo.trim()) {
      this.errore.set('Inserisci almeno un titolo');
      return;
    }

    const [ore, minuti] = this.nuovaOra.split(':').map(Number);
    const dataOra = new Date(giorno);
    dataOra.setHours(ore, minuti, 0, 0);

    const payload: any = {
      titolo: this.nuovoTitolo,
      dataOra: this.formattaPerBackend(dataOra),
      descrizione: this.nuovaDescrizione || undefined,
    };
    if (this.nuovoContattoId) {
      payload.contattoId = this.nuovoContattoId;
    }

    this.appuntamentoService.crea(payload).subscribe({
      next: () => {
        this.mostraForm.set(false);
        this.caricaAppuntamenti();
      },
      error: (err) => this.errore.set(err.error?.messaggio || 'Errore durante il salvataggio'),
    });
  }

  eliminaAppuntamento(id: number | undefined): void {
    if (!id) return;
    if (!confirm('Eliminare questo appuntamento?')) return;

    this.appuntamentoService.elimina(id).subscribe({
      next: () => this.caricaAppuntamenti(),
    });
  }

  appuntamentiGiornoSelezionato(): Appuntamento[] {
    const giorno = this.giornoSelezionato();
    if (!giorno) return [];
    return this.appuntamentiDelGiorno(giorno);
  }

  private formattaPerBackend(data: Date): string {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}T${pad(data.getHours())}:${pad(data.getMinutes())}:00`;
  }
}
