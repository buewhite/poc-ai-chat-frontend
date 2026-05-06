import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PersonaService } from '../../../core/services/persona.service';
import { Persona } from '../../../core/models/persona.model';

@Component({
  selector: 'app-test-persona',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './test-persona.component.html'
})
export class TestPersonaComponent {
  private readonly personaService = inject(PersonaService);

  readonly personas = signal<Persona[]>([]);
  readonly selectedId = signal<string>('');
  readonly prompt = signal('สวัสดี ช่วยแนะนำตัวเองหน่อย');
  readonly running = signal(false);
  readonly reply = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    this.personaService.listAllPersonas().subscribe({
      next: (list) => {
        this.personas.set(list);
        if (list.length) this.selectedId.set(list[0].id);
      }
    });
  }

  run(): void {
    const id = this.selectedId();
    if (!id || !this.prompt().trim()) return;
    this.running.set(true);
    this.reply.set(null);
    this.errorMessage.set(null);

    this.personaService.testPersona(id, this.prompt()).subscribe({
      next: (resp) => {
        this.reply.set(resp.reply);
        this.running.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.error ?? 'ทดสอบไม่สำเร็จ');
        this.running.set(false);
      }
    });
  }
}
