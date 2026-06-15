import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Transaccion } from '../types/models';

@Injectable({ providedIn: 'root' })
export class TransaccionesService {
  private url = `${environment.apiUrl}/transacciones`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(this.url);
  }

  create(transaccion: Transaccion): Observable<Transaccion> {
    return this.http.post<Transaccion>(this.url, transaccion);
  }

  getByEmail(email: string): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(`${this.url}/cliente/${email}`);
  }

  getByIdiomas(origen: string, destino: string): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(`${this.url}/${origen}/${destino}`);
  }
}
