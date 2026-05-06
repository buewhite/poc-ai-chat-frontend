import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PersonaService } from '../../../core/services/persona.service';
import { Persona } from '../../../core/models/persona.model';

@Component({
  selector: 'app-personas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './personas.component.html',
  styleUrl: './personas.component.scss'
})
export class PersonasComponent {
  private readonly fb = inject(FormBuilder);
  private readonly personaService = inject(PersonaService);

  readonly personas = signal<Persona[]>([]);
  readonly loading = signal(true);
  readonly editing = signal<Persona | null>(null);
  readonly modalOpen = signal(false);
  readonly saving = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    id: ['', [Validators.required, Validators.pattern(/^[A-Za-z][A-Za-z0-9_]{1,49}$/)]],
    name: ['', Validators.required],
    detail: ['', Validators.required],
    userEnableFlag: ['Y' as 'Y' | 'N', Validators.required]
  });

  constructor() {
    this.refresh();
  }

  refresh(): void {
    this.loading.set(true);
    this.personaService.listAllPersonas().subscribe({
      next: (list) => {
        this.personas.set(list);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  openCreate(): void {
    this.editing.set(null);
    this.form.reset({ id: '', name: '', detail: '', userEnableFlag: 'Y' });
    this.form.controls.id.enable();
    this.errorMessage.set(null);
    this.modalOpen.set(true);
  }

  openEdit(p: Persona): void {
    this.editing.set(p);
    this.form.reset({
      id: p.id,
      name: p.name,
      detail: p.detail,
      userEnableFlag: p.userEnableFlag
    });
    this.form.controls.id.disable(); // primary key ห้ามแก้ไข
    this.errorMessage.set(null);
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    this.errorMessage.set(null);
    const payload = this.form.getRawValue();
    const target = this.editing();

    const obs$ = target
      ? this.personaService.updatePersona(target.id, {
          name: payload.name,
          detail: payload.detail,
          userEnableFlag: payload.userEnableFlag
        })
      : this.personaService.createPersona(payload);

    obs$.subscribe({
      next: () => {
        this.saving.set(false);
        this.modalOpen.set(false);
        this.refresh();
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.error ?? 'บันทึกไม่สำเร็จ');
        this.saving.set(false);
      }
    });
  }

  delete(p: Persona): void {
    if (!confirm(`ลบ persona "${p.name}" ใช่หรือไม่?`)) return;
    this.personaService.deletePersona(p.id).subscribe({
      next: () => this.refresh(),
      error: (err) => alert(err?.error?.error ?? 'ลบไม่สำเร็จ')
    });
  }
}
