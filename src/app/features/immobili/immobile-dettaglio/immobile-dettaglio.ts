import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { ImmobileService } from '../../../core/services/immobile.service';
import { AuthService } from '../../../core/services/auth.service';
import { Immobile } from '../../../core/models/immobile.model';

@Component({
  selector: 'app-immobile-dettaglio',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './immobile-dettaglio.html',
  styleUrl: './immobile-dettaglio.css',
})
export class ImmobileDettaglioComponent implements OnInit {
  immobile = signal<Immobile | null>(null);
  caricamento = signal(true);
  errore = signal<string | null>(null);

  constructor(
    private immobileService: ImmobileService,
    public authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.immobileService.trovaPerId(id).subscribe({
      next: (dati) => {
        this.immobile.set(dati);
        this.caricamento.set(false);
      },
      error: () => {
        this.errore.set('Immobile non trovato');
        this.caricamento.set(false);
      },
    });
  }

  eliminaImmobile(): void {
    const i = this.immobile();
    if (!i?.id) return;
    if (!confirm('Sei sicuro di voler disattivare questo immobile?')) return;

    this.immobileService.elimina(i.id).subscribe({
      next: () => this.router.navigate(['/immobili']),
      error: () => this.errore.set("Impossibile eliminare l'immobile"),
    });
  }
}
