import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Socio } from '../types/models';

@Injectable({ providedIn: 'root' })
export class SociosService {
  private url = `${environment.apiUrl}/socios`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Socio[]> {
    return this.http.get<Socio[]>(this.url);
  }

  getActivos(): Observable<Socio[]> {
    return this.http.get<Socio[]>(`${this.url}/activos`);
  }

  create(socio: Socio): Observable<Socio> {
    return this.http.post<Socio>(this.url, socio);
  }

  update(id: number, socio: Partial<Socio>): Observable<Socio> {
    return this.http.put<Socio>(`${this.url}/${id}`, socio);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
