import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ContattoService } from '../../../core/services/contatto.service';
import { AuthService } from '../../../core/services/auth.service';
import { Contatto } from '../../../core/models/contatto.model';

@Component({
  selector: 'app-contatto-dettaglio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contatto-dettaglio.html',
  styleUrl: './contatto-dettaglio.css',
})
export class ContattoDettaglioComponent implements OnInit {
  contatto = signal<Contatto | null>(null);
  caricamento = signal(true);
  errore = signal<string | null>(null);

  constructor(
    private contattoService: ContattoService,
    public authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.contattoService.trovaPerId(id).subscribe({
      next: (dati) => {
        this.contatto.set(dati);
        this.caricamento.set(false);
      },
      error: () => {
        this.errore.set('Contatto non trovato');
        this.caricamento.set(false);
      },
    });
  }

  eliminaContatto(): void {
    const c = this.contatto();
    if (!c?.id) return;
    if (!confirm('Sei sicuro di voler disattivare questo contatto?')) return;

    this.contattoService.elimina(c.id).subscribe({
      next: () => this.router.navigate(['/contatti']),
      error: () => this.errore.set('Impossibile eliminare il contatto'),
    });
  }
}
