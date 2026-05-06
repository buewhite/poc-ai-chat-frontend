import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConfigService } from '../../../core/services/config.service';

@Component({
  selector: 'app-config',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './config.component.html'
})
export class ConfigComponent {
  private readonly fb = inject(FormBuilder);
  private readonly configService = inject(ConfigService);

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly successMessage = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    apiKey: ['', [Validators.required, Validators.minLength(10)]],
    model: ['claude-sonnet-4-6', Validators.required],
    maxTokens: [1024, [Validators.required, Validators.min(64), Validators.max(8192)]],
    systemPromptPrefix: [''],
    dailyRequestLimit: [200, [Validators.required, Validators.min(1)]]
  });

  constructor() {
    this.configService.getConfig().subscribe({
      next: (cfg) => {
        this.form.patchValue(cfg);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    this.successMessage.set(null);
    this.errorMessage.set(null);

    this.configService.updateConfig(this.form.getRawValue()).subscribe({
      next: () => {
        this.successMessage.set('บันทึก config เรียบร้อย');
        this.saving.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.error ?? 'บันทึกไม่สำเร็จ');
        this.saving.set(false);
      }
    });
  }
}
