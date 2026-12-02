import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Immobile } from '../models/immobile.model';
import { RispostaConAvviso } from '../models/risposta-con-avviso.model';

@Injectable({
  providedIn: 'root',
})
export class ImmobileService {
  private apiUrl = `${environment.apiUrl}/immobili`;

  constructor(private http: HttpClient) {}

  trovaTutti(): Observable<Immobile[]> {
    return this.http.get<Immobile[]>(this.apiUrl);
  }

  trovaPerId(id: number): Observable<Immobile> {
    return this.http.get<Immobile>(`${this.apiUrl}/${id}`);
  }

  crea(immobile: Immobile): Observable<RispostaConAvviso<Immobile>> {
    return this.http.post<RispostaConAvviso<Immobile>>(this.apiUrl, immobile);
  }

  aggiorna(id: number, immobile: Immobile): Observable<Immobile> {
    return this.http.put<Immobile>(`${this.apiUrl}/${id}`, immobile);
  }

  elimina(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  riattiva(id: number): Observable<Immobile> {
    return this.http.patch<Immobile>(`${this.apiUrl}/${id}/riattiva`, {});
  }
}
