import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, DatePipe } from '@angular/common';
import { ContattoService } from '../../core/services/contatto.service';
import { ImmobileService } from '../../core/services/immobile.service';
import { TrattativaService } from '../../core/services/trattativa.service';
import { AuthService } from '../../core/services/auth.service';
import { Contatto } from '../../core/models/contatto.model';
import { Immobile } from '../../core/models/immobile.model';
import { Trattativa } from '../../core/models/trattativa.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, FormsModule, DecimalPipe, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  totaleContatti = signal<number | null>(null);
  totaleImmobili = signal<number | null>(null);
  trattativeInCorso = signal<number | null>(null);

  contatti = signal<Contatto[]>([]);
  immobili = signal<Immobile[]>([]);
  trattative = signal<Trattativa[]>([]);

  ricercaContatti = '';
  ricercaImmobili = '';

  constructor(
    public authService: AuthService,
    private contattoService: ContattoService,
    private immobileService: ImmobileService,
    private trattativaService: TrattativaService,
  ) {}

  ngOnInit(): void {
    this.contattoService.trovaTutti().subscribe({
      next: (dati) => {
        this.contatti.set(dati);
        this.totaleContatti.set(dati.length);
      },
      error: () => this.totaleContatti.set(0),
    });

    this.immobileService.trovaTutti().subscribe({
      next: (dati) => {
        this.immobili.set(dati);
        this.totaleImmobili.set(dati.length);
      },
      error: () => this.totaleImmobili.set(0),
    });

    this.trattativaService.trovaTutte().subscribe({
      next: (dati) => {
        this.trattative.set(dati);
        const inCorso = dati.filter(
          (t) => t.stato !== 'CHIUSA_POSITIVA' && t.stato !== 'CHIUSA_NEGATIVA',
        );
        this.trattativeInCorso.set(inCorso.length);
      },
      error: () => this.trattativeInCorso.set(0),
    });
  }

  get contattiFiltrati(): Contatto[] {
    const testo = this.ricercaContatti.trim().toLowerCase();
    const lista = testo
      ? this.contatti().filter((c) => c.nome.toLowerCase().includes(testo))
      : this.contatti();
    return lista.slice(0, 5);
  }

  get immobiliFiltrati(): Immobile[] {
    const testo = this.ricercaImmobili.trim().toLowerCase();
    const lista = testo
      ? this.immobili().filter((i) => i.indirizzo.toLowerCase().includes(testo))
      : this.immobili();
    return lista.slice(0, 5);
  }

  get trattativeRecenti(): Trattativa[] {
    return [...this.trattative()]
      .sort((a, b) => {
        const dataA = a.dataUltimoAggiornamento ? new Date(a.dataUltimoAggiornamento).getTime() : 0;
        const dataB = b.dataUltimoAggiornamento ? new Date(b.dataUltimoAggiornamento).getTime() : 0;
        return dataB - dataA;
      })
      .slice(0, 5);
  }

  statoClasse(stato: string): string {
    const mappa: Record<string, string> = {
      DISPONIBILE: 'stato-disponibile',
      IN_TRATTATIVA: 'stato-trattativa',
      VENDUTO: 'stato-venduto',
      AFFITTATO: 'stato-affittato',
    };
    return mappa[stato] || '';
  }

  statoTrattativaClasse(stato: string): string {
    const mappa: Record<string, string> = {
      LEAD: 'stato-lead',
      VISITA_FISSATA: 'stato-visita',
      OFFERTA: 'stato-offerta',
      CHIUSA_POSITIVA: 'stato-positiva',
      CHIUSA_NEGATIVA: 'stato-negativa',
    };
    return mappa[stato] || '';
  }
}
