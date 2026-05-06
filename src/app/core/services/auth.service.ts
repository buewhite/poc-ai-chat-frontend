import { Injectable, inject, signal } from '@angular/core';
import {
  Auth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  user,
  User
} from '@angular/fire/auth';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AppUser, UserRole } from '../models/user.model';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth = inject(Auth);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly currentUser = signal<AppUser | null>(null);
  readonly loading = signal<boolean>(true);

  constructor() {
    user(this.auth).subscribe(async (firebaseUser: User | null) => {
      if (!firebaseUser) {
        this.currentUser.set(null);
        this.loading.set(false);
        return;
      }
      try {
        const profile = await this.syncProfile(firebaseUser);
        this.currentUser.set(profile);
      } catch (err) {
        console.error('Failed to sync user profile:', err);
        this.currentUser.set(null);
      } finally {
        this.loading.set(false);
      }
    });
  }

  async loginWithGoogle(): Promise<void> {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(this.auth, provider);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
    this.router.navigate(['/login']);
  }

  async getIdToken(force = false): Promise<string | null> {
    const u = this.auth.currentUser;
    if (!u) return null;
    return u.getIdToken(force);
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }

  private async syncProfile(firebaseUser: User): Promise<AppUser> {
    // เรียก backend /auth/sync เพื่อสร้าง/อัพเดท doc users/{uid} แล้วส่ง role กลับมา
    const resp = await firstValueFrom(
      this.http.post<{ role: UserRole }>(`${environment.apiBaseUrl}/auth/sync`, {})
    );
    return {
      uid: firebaseUser.uid,
      email: firebaseUser.email ?? '',
      displayName: firebaseUser.displayName ?? '',
      photoURL: firebaseUser.photoURL,
      role: resp.role
    };
  }
}
