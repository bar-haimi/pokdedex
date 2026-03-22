import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'pokehub_is_admin';

@Injectable({ providedIn: 'root' })
export class AuthService {
  /** Demo: toggle admin from navbar; persisted for convenience */
  readonly isAdmin = signal(this.readStored());

  setAdmin(value: boolean): void {
    this.isAdmin.set(value);
    if (value) {
      localStorage.setItem(STORAGE_KEY, '1');
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  toggleAdmin(): void {
    this.setAdmin(!this.isAdmin());
  }

  private readStored(): boolean {
    return localStorage.getItem(STORAGE_KEY) === '1';
  }
}
