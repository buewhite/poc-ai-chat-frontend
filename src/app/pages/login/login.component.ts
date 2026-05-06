import { Component, inject, signal, effect } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly busy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    // เมื่อ user login แล้ว auth.currentUser จะถูก set → redirect
    effect(() => {
      const user = this.auth.currentUser();
      if (!user) return;
      if (user.role === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/personas']);
      }
    });
  }

  async loginWithGoogle(): Promise<void> {
    this.busy.set(true);
    this.errorMessage.set(null);
    try {
      await this.auth.loginWithGoogle();
    } catch (err: unknown) {
      console.error(err);
      this.errorMessage.set('เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
    } finally {
      this.busy.set(false);
    }
  }
}
