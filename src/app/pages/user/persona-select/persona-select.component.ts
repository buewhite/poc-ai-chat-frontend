import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PersonaService } from '../../../core/services/persona.service';
import { ChatService } from '../../../core/services/chat.service';
import { AuthService } from '../../../core/services/auth.service';
import { Persona } from '../../../core/models/persona.model';

@Component({
  selector: 'app-persona-select',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './persona-select.component.html',
  styleUrl: './persona-select.component.scss'
})
export class PersonaSelectComponent {
  private readonly personaService = inject(PersonaService);
  private readonly chatService = inject(ChatService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly personas = signal<Persona[]>([]);
  readonly loading = signal(true);
  readonly creatingFor = signal<string | null>(null);
  readonly usage = signal<{ used: number; limit: number } | null>(null);

  constructor() {
    this.personaService.listAvailablePersonas().subscribe({
      next: (list) => {
        this.personas.set(list);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });

    this.chatService.getTodayUsage().subscribe({
      next: (u) => this.usage.set(u),
      error: () => {}
    });
  }

  startChat(p: Persona): void {
    this.creatingFor.set(p.id);
    this.chatService.createChat(p.id).subscribe({
      next: (chat) => {
        this.creatingFor.set(null);
        this.router.navigate(['/chat', p.id], { queryParams: { c: chat.id } });
      },
      error: () => {
        // fallback: ให้ chat component สร้างเอง
        this.creatingFor.set(null);
        this.router.navigate(['/chat', p.id]);
      }
    });
  }

  logout(): void {
    this.auth.logout();
  }

  protected get currentUser() { return this.auth.currentUser; }
  protected get isAdmin() { return this.auth.isAdmin(); }
}
