import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ContattoService } from '../../../core/services/contatto.service';
import { Contatto } from '../../../core/models/contatto.model';

@Component({
  selector: 'app-contatto-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './contatto-form.html',
  styleUrl: './contatto-form.css',
})
export class ContattoFormComponent implements OnInit {
  contatto: Contatto = {
    nome: '',
    telefono: '',
    tipo: 'ACQUIRENTE',
  };

  idEsistente: number | null = null;
  caricamento = signal(false);
  errore = signal<string | null>(null);
  avviso = signal<string | null>(null);

  tipiContatto = ['ACQUIRENTE', 'VENDITORE', 'AFFITTUARIO'];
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

  constructor(
    private contattoService: ContattoService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.idEsistente = Number(idParam);
      this.caricaContatto(this.idEsistente);
    }
  }

  private caricaContatto(id: number): void {
    this.caricamento.set(true);
    this.contattoService.trovaPerId(id).subscribe({
      next: (dati) => {
        this.contatto = dati;
        this.caricamento.set(false);
      },
      error: () => {
        this.errore.set('Impossibile caricare il contatto');
        this.caricamento.set(false);
      },
    });
  }

  onSubmit(): void {
    this.errore.set(null);
    this.avviso.set(null);
    this.caricamento.set(true);

    if (this.idEsistente) {
      this.contattoService.aggiorna(this.idEsistente, this.contatto).subscribe({
        next: () => this.router.navigate(['/contatti']),
        error: (err) => this.gestisciErrore(err),
      });
    } else {
      this.contattoService.crea(this.contatto).subscribe({
        next: (risposta) => {
          this.caricamento.set(false);
          if (risposta.avviso) {
            this.avviso.set(risposta.avviso);
          } else {
            this.router.navigate(['/contatti']);
          }
        },
        error: (err) => this.gestisciErrore(err),
      });
    }
  }

  vaiAllaLista(): void {
    this.router.navigate(['/contatti']);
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
