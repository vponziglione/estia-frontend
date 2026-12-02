import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TrattativaService } from '../../../core/services/trattativa.service';
import { ContattoService } from '../../../core/services/contatto.service';
import { ImmobileService } from '../../../core/services/immobile.service';
import { Contatto } from '../../../core/models/contatto.model';
import { Immobile } from '../../../core/models/immobile.model';

@Component({
  selector: 'app-trattativa-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './trattativa-form.html',
  styleUrl: './trattativa-form.css',
})
export class TrattativaFormComponent implements OnInit {
  contatti = signal<Contatto[]>([]);
  immobili = signal<Immobile[]>([]);

  contattoId: number | null = null;
  immobileId: number | null = null;

  caricamento = signal(false);
  errore = signal<string | null>(null);

  constructor(
    private trattativaService: TrattativaService,
    private contattoService: ContattoService,
    private immobileService: ImmobileService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.contattoService.trovaTutti().subscribe({
      next: (dati) => this.contatti.set(dati),
    });
    this.immobileService.trovaTutti().subscribe({
      next: (dati) => this.immobili.set(dati),
    });
  }

  onSubmit(): void {
    if (!this.contattoId || !this.immobileId) {
      this.errore.set('Seleziona sia un contatto che un immobile');
      return;
    }

    this.errore.set(null);
    this.caricamento.set(true);

    this.trattativaService.crea(this.contattoId, this.immobileId).subscribe({
      next: () => this.router.navigate(['/trattative']),
      error: (err) => {
        this.caricamento.set(false);
        this.errore.set(err.error?.messaggio || 'Errore durante la creazione della trattativa');
      },
    });
  }
}
