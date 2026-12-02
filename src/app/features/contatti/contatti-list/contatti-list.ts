import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContattoService } from '../../../core/services/contatto.service';
import { AuthService } from '../../../core/services/auth.service';
import { Contatto } from '../../../core/models/contatto.model';

@Component({
  selector: 'app-contatti-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contatti-list.html',
  styleUrl: './contatti-list.css',
})
export class ContattiListComponent implements OnInit {
  contatti = signal<Contatto[]>([]);
  caricamento = signal(true);
  errore = signal<string | null>(null);

  constructor(
    private contattoService: ContattoService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.caricaContatti();
  }

  caricaContatti(): void {
    this.caricamento.set(true);
    this.contattoService.trovaTutti().subscribe({
      next: (dati) => {
        this.contatti.set(dati);
        this.caricamento.set(false);
      },
      error: (err) => {
        this.errore.set('Impossibile caricare i contatti');
        this.caricamento.set(false);
      },
    });
  }

  eliminaContatto(id: number | undefined): void {
    if (!id) return;
    if (!confirm('Sei sicuro di voler disattivare questo contatto?')) return;

    this.contattoService.elimina(id).subscribe({
      next: () => this.caricaContatti(),
      error: () => this.errore.set('Impossibile eliminare il contatto'),
    });
  }

  logout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}
