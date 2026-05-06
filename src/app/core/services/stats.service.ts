import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UserStats {
  totalUsers: number;
  totalAdmins: number;
  totalGeneral: number;
}

export interface ApiUsageStats {
  month: string;             // YYYYMM
  totalRequests: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  estimatedCostUsd: number;
}

export interface PersonaUsageStats {
  personaId: string;
  personaName: string;
  totalMessages: number;
  lastMessageAt: string | null;
}

@Injectable({ providedIn: 'root' })
export class StatsService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  userStats(): Observable<UserStats> {
    return this.http.get<UserStats>(`${this.base}/admin/stats/users`);
  }
  apiStats(): Observable<ApiUsageStats[]> {
    return this.http.get<ApiUsageStats[]>(`${this.base}/admin/stats/api`);
  }
  personaStats(): Observable<PersonaUsageStats[]> {
    return this.http.get<PersonaUsageStats[]>(`${this.base}/admin/stats/personas`);
  }
}
