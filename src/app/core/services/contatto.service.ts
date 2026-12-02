import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Contatto } from '../models/contatto.model';
import { RispostaConAvviso } from '../models/risposta-con-avviso.model';

@Injectable({
  providedIn: 'root',
})
export class ContattoService {
  private apiUrl = `${environment.apiUrl}/contatti`;

  constructor(private http: HttpClient) {}

  trovaTutti(): Observable<Contatto[]> {
    return this.http.get<Contatto[]>(this.apiUrl);
  }

  trovaPerId(id: number): Observable<Contatto> {
    return this.http.get<Contatto>(`${this.apiUrl}/${id}`);
  }

  crea(contatto: Contatto): Observable<RispostaConAvviso<Contatto>> {
    return this.http.post<RispostaConAvviso<Contatto>>(this.apiUrl, contatto);
  }

  aggiorna(id: number, contatto: Contatto): Observable<Contatto> {
    return this.http.put<Contatto>(`${this.apiUrl}/${id}`, contatto);
  }

  elimina(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  riattiva(id: number): Observable<Contatto> {
    return this.http.patch<Contatto>(`${this.apiUrl}/${id}/riattiva`, {});
  }
}
