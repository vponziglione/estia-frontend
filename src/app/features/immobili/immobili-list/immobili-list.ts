import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImmobileService } from '../../../core/services/immobile.service';
import { AuthService } from '../../../core/services/auth.service';
import { Immobile } from '../../../core/models/immobile.model';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-immobili-list',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './immobili-list.html',
  styleUrl: './immobili-list.css',
})
export class ImmobiliListComponent implements OnInit {
  immobili = signal<Immobile[]>([]);
  caricamento = signal(true);
  errore = signal<string | null>(null);

  constructor(
    private immobileService: ImmobileService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.caricaImmobili();
  }

  caricaImmobili(): void {
    this.caricamento.set(true);
    this.immobileService.trovaTutti().subscribe({
      next: (dati) => {
        this.immobili.set(dati);
        this.caricamento.set(false);
      },
      error: () => {
        this.errore.set('Impossibile caricare gli immobili');
        this.caricamento.set(false);
      },
    });
  }

  eliminaImmobile(id: number | undefined): void {
    if (!id) return;
    if (!confirm('Sei sicuro di voler disattivare questo immobile?')) return;

    this.immobileService.elimina(id).subscribe({
      next: () => this.caricaImmobili(),
      error: () => this.errore.set("Impossibile eliminare l'immobile"),
    });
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
}
