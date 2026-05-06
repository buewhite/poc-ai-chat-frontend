import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Persona, PersonaCreatePayload } from '../models/persona.model';

@Injectable({ providedIn: 'root' })
export class PersonaService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  // === User-facing ===
  listAvailablePersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(`${this.base}/personas`);
  }

  // === Admin ===
  listAllPersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(`${this.base}/admin/personas`);
  }
  createPersona(payload: PersonaCreatePayload): Observable<Persona> {
    return this.http.post<Persona>(`${this.base}/admin/personas`, payload);
  }
  updatePersona(id: string, payload: Partial<PersonaCreatePayload>): Observable<Persona> {
    return this.http.put<Persona>(`${this.base}/admin/personas/${id}`, payload);
  }
  deletePersona(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/admin/personas/${id}`);
  }
  testPersona(id: string, prompt: string): Observable<{ reply: string }> {
    return this.http.post<{ reply: string }>(`${this.base}/admin/personas/${id}/test`, { prompt });
  }
}
