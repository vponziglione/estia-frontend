import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Immobile } from '../models/immobile.model';

@Injectable({
  providedIn: 'root',
})
export class MatchingService {
  private apiUrl = `${environment.apiUrl}/matching`;

  constructor(private http: HttpClient) {}

  trovaImmobiliCompatibili(contattoId: number): Observable<Immobile[]> {
    return this.http.get<Immobile[]>(`${this.apiUrl}/contatto/${contattoId}`);
  }
}
