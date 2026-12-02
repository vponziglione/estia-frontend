import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { TrattativaService } from '../../../core/services/trattativa.service';
import { AuthService } from '../../../core/services/auth.service';
import { Trattativa } from '../../../core/models/trattativa.model';

@Component({
  selector: 'app-trattative-list',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './trattative-list.html',
  styleUrl: './trattative-list.css',
})
export class TrattativeListComponent implements OnInit {
  // ... resto invariato
  trattative = signal<Trattativa[]>([]);
  caricamento = signal(true);
  errore = signal<string | null>(null);

  stati = ['LEAD', 'VISITA_FISSATA', 'OFFERTA', 'CHIUSA_POSITIVA', 'CHIUSA_NEGATIVA'];

  constructor(
    private trattativaService: TrattativaService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.caricaTrattative();
  }

  caricaTrattative(): void {
    this.caricamento.set(true);
    this.trattativaService.trovaTutte().subscribe({
      next: (dati) => {
        this.trattative.set(dati);
        this.caricamento.set(false);
      },
      error: () => {
        this.errore.set('Impossibile caricare le trattative');
        this.caricamento.set(false);
      },
    });
  }

  onCambioStato(trattativa: Trattativa, nuovoStato: string): void {
    if (!trattativa.id) return;

    this.trattativaService.aggiornaStato(trattativa.id, nuovoStato).subscribe({
      next: () => this.caricaTrattative(),
      error: () => this.errore.set('Impossibile aggiornare lo stato'),
    });
  }

  eliminaTrattativa(id: number | undefined): void {
    if (!id) return;
    if (
      !confirm("Sei sicuro di voler eliminare questa trattativa? L'operazione non è reversibile.")
    )
      return;

    this.trattativaService.elimina(id).subscribe({
      next: () => this.caricaTrattative(),
      error: () => this.errore.set('Impossibile eliminare la trattativa'),
    });
  }

  statoClasse(stato: string): string {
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
