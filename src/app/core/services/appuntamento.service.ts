import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Appuntamento } from '../models/appuntamento.model';

@Injectable({
  providedIn: 'root',
})
export class AppuntamentoService {
  private apiUrl = `${environment.apiUrl}/appuntamenti`;

  constructor(private http: HttpClient) {}

  trovaTutti(): Observable<Appuntamento[]> {
    return this.http.get<Appuntamento[]>(this.apiUrl);
  }

  trovaProssimi(): Observable<Appuntamento[]> {
    return this.http.get<Appuntamento[]>(`${this.apiUrl}/prossimi`);
  }

  crea(appuntamento: {
    titolo: string;
    dataOra: string;
    descrizione?: string;
    contattoId?: number;
  }): Observable<Appuntamento> {
    return this.http.post<Appuntamento>(this.apiUrl, appuntamento);
  }

  elimina(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
