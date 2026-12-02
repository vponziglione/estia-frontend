import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  email = '';
  password = '';
  erroreMessaggio = signal<string | null>(null);
  caricamento = signal(false);

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onSubmit(): void {
    this.erroreMessaggio.set(null);
    this.caricamento.set(true);

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.caricamento.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.caricamento.set(false);
        this.erroreMessaggio.set(err.error?.messaggio || 'Errore durante il login');
      },
    });
  }
}
