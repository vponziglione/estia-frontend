import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ImmobileService } from '../../../core/services/immobile.service';
import { Immobile } from '../../../core/models/immobile.model';

@Component({
  selector: 'app-immobile-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './immobile-form.html',
  styleUrl: './immobile-form.css',
})
export class ImmobileFormComponent implements OnInit {
  immobile: Immobile = {
    indirizzo: '',
    zona: '',
    prezzo: 0,
    tipo: 'APPARTAMENTO',
    stato: 'DISPONIBILE',
  };

  idEsistente: number | null = null;
  caricamento = signal(false);
  errore = signal<string | null>(null);
  avviso = signal<string | null>(null);

  tipiImmobile = [
    'APPARTAMENTO',
    'VILLA',
    'ATTICO',
    'LOFT',
    'RUSTICO',
    'MONOLOCALE',
    'BOX',
    'ALTRO',
  ];
  statiImmobile = ['DISPONIBILE', 'IN_TRATTATIVA', 'VENDUTO', 'AFFITTATO'];

  constructor(
    private immobileService: ImmobileService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.idEsistente = Number(idParam);
      this.caricaImmobile(this.idEsistente);
    }
  }

  private caricaImmobile(id: number): void {
    this.caricamento.set(true);
    this.immobileService.trovaPerId(id).subscribe({
      next: (dati) => {
        this.immobile = dati;
        this.caricamento.set(false);
      },
      error: () => {
        this.errore.set("Impossibile caricare l'immobile");
        this.caricamento.set(false);
      },
    });
  }

  onSubmit(): void {
    this.errore.set(null);
    this.avviso.set(null);
    this.caricamento.set(true);

    if (this.idEsistente) {
      this.immobileService.aggiorna(this.idEsistente, this.immobile).subscribe({
        next: () => this.router.navigate(['/immobili']),
        error: (err) => this.gestisciErrore(err),
      });
    } else {
      this.immobileService.crea(this.immobile).subscribe({
        next: (risposta) => {
          this.caricamento.set(false);
          if (risposta.avviso) {
            this.avviso.set(risposta.avviso);
          } else {
            this.router.navigate(['/immobili']);
          }
        },
        error: (err) => this.gestisciErrore(err),
      });
    }
  }

  vaiAllaLista(): void {
    this.router.navigate(['/immobili']);
  }

  private gestisciErrore(err: any): void {
    this.caricamento.set(false);
    if (err.error?.dettagli?.length) {
      this.errore.set(err.error.dettagli.join(', '));
    } else {
      this.errore.set(err.error?.messaggio || 'Errore durante il salvataggio');
    }
  }
}
