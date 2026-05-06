import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsService, ApiUsageStats, PersonaUsageStats, UserStats } from '../../../core/services/stats.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent {
  private readonly statsService = inject(StatsService);

  readonly userStats = signal<UserStats | null>(null);
  readonly apiStats = signal<ApiUsageStats[]>([]);
  readonly personaStats = signal<PersonaUsageStats[]>([]);
  readonly loading = signal(true);

  constructor() {
    this.refresh();
  }

  refresh(): void {
    this.loading.set(true);
    this.statsService.userStats().subscribe((s) => this.userStats.set(s));
    this.statsService.apiStats().subscribe((s) => this.apiStats.set(s));
    this.statsService.personaStats().subscribe({
      next: (s) => {
        this.personaStats.set(s);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  totalApiRequests(): number {
    return this.apiStats().reduce((acc, m) => acc + (m.totalRequests ?? 0), 0);
  }
  totalApiCost(): number {
    return this.apiStats().reduce((acc, m) => acc + (m.estimatedCostUsd ?? 0), 0);
  }
}
