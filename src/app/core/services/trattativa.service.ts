import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Trattativa } from '../models/trattativa.model';

@Injectable({
  providedIn: 'root',
})
export class TrattativaService {
  private apiUrl = `${environment.apiUrl}/trattative`;

  constructor(private http: HttpClient) {}

  trovaTutte(): Observable<Trattativa[]> {
    return this.http.get<Trattativa[]>(this.apiUrl);
  }

  trovaPerId(id: number): Observable<Trattativa> {
    return this.http.get<Trattativa>(`${this.apiUrl}/${id}`);
  }

  crea(contattoId: number, immobileId: number): Observable<Trattativa> {
    return this.http.post<Trattativa>(this.apiUrl, { contattoId, immobileId });
  }

  aggiornaStato(id: number, nuovoStato: string): Observable<Trattativa> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.patch<Trattativa>(`${this.apiUrl}/${id}/stato`, JSON.stringify(nuovoStato), {
      headers,
    });
  }

  elimina(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
