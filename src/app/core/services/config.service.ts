import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClaudeConfig } from '../models/config.model';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  getConfig(): Observable<ClaudeConfig> {
    return this.http.get<ClaudeConfig>(`${this.base}/admin/config`);
  }
  updateConfig(payload: ClaudeConfig): Observable<ClaudeConfig> {
    return this.http.put<ClaudeConfig>(`${this.base}/admin/config`, payload);
  }
}
