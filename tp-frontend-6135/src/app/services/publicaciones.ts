import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Publicacion } from '../types/models';

@Injectable({ providedIn: 'root' })
export class PublicacionesService {
  private url = `${environment.apiUrl}/publicaciones`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Publicacion[]> {
    return this.http.get<Publicacion[]>(this.url);
  }

  create(publicacion: Publicacion): Observable<Publicacion> {
    return this.http.post<Publicacion>(this.url, publicacion);
  }

  update(id: number, publicacion: Partial<Publicacion>): Observable<Publicacion> {
    return this.http.put<Publicacion>(`${this.url}/${id}`, publicacion);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }

  buscar(titulo: string, vigente: boolean | null): Observable<Publicacion[]> {
    let params = new HttpParams();
    if (titulo) params = params.set('titulo', titulo);
    if (vigente !== null) params = params.set('vigente', String(vigente));
    return this.http.get<Publicacion[]>(`${this.url}/buscar`, { params });
  }
}
