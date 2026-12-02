import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContattoService } from '../../core/services/contatto.service';
import { MatchingService } from '../../core/services/matching.service';
import { Contatto } from '../../core/models/contatto.model';
import { Immobile } from '../../core/models/immobile.model';

@Component({
  selector: 'app-matching',
  standalone: true,
  imports: [RouterLink, DecimalPipe, FormsModule],
  templateUrl: './matching.html',
  styleUrl: './matching.css',
})
export class MatchingComponent implements OnInit {
  contatti = signal<Contatto[]>([]);
  contattoSelezionatoId: number | null = null;
  contattoSelezionato = signal<Contatto | null>(null);

  risultati = signal<Immobile[]>([]);
  caricamento = signal(false);
  ricercaEffettuata = signal(false);
  errore = signal<string | null>(null);

  constructor(
    private contattoService: ContattoService,
    private matchingService: MatchingService,
  ) {}

  ngOnInit(): void {
    this.contattoService.trovaTutti().subscribe({
      next: (dati) => this.contatti.set(dati),
      error: () => this.errore.set('Impossibile caricare i contatti'),
    });
  }

  onCambioContatto(): void {
    this.risultati.set([]);
    this.ricercaEffettuata.set(false);
    this.errore.set(null);

    if (!this.contattoSelezionatoId) {
      this.contattoSelezionato.set(null);
      return;
    }

    const contatto = this.contatti().find((c) => c.id === this.contattoSelezionatoId) ?? null;
    this.contattoSelezionato.set(contatto);

    this.caricamento.set(true);
    this.matchingService.trovaImmobiliCompatibili(this.contattoSelezionatoId).subscribe({
      next: (dati) => {
        this.risultati.set(dati);
        this.caricamento.set(false);
        this.ricercaEffettuata.set(true);
      },
      error: () => {
        this.errore.set('Impossibile calcolare il matching');
        this.caricamento.set(false);
      },
    });
  }
}
