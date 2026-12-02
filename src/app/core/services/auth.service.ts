import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, RegistrazioneRequest, AuthResponse } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private readonly TOKEN_KEY = 'crm_token';

  // signal: stato reattivo che i componenti possono leggere per sapere se l'utente è loggato
  utenteCorrente = signal<AuthResponse | null>(this.leggiUtenteSalvato());

  constructor(private http: HttpClient) {}

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, request)
      .pipe(tap((risposta) => this.salvaSessione(risposta)));
  }

  registra(request: RegistrazioneRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/registrazione`, request)
      .pipe(tap((risposta) => this.salvaSessione(risposta)));
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.utenteCorrente.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isAutenticato(): boolean {
    return this.getToken() !== null;
  }

  isAdmin(): boolean {
    return this.utenteCorrente()?.ruolo === 'ADMIN_AGENZIA';
  }

  private salvaSessione(risposta: AuthResponse): void {
    localStorage.setItem(this.TOKEN_KEY, risposta.token);
    localStorage.setItem('crm_utente', JSON.stringify(risposta));
    this.utenteCorrente.set(risposta);
  }

  private leggiUtenteSalvato(): AuthResponse | null {
    const salvato = localStorage.getItem('crm_utente');
    return salvato ? JSON.parse(salvato) : null;
  }
}
