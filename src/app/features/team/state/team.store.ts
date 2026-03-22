import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'pokehub_team';
const MAX_TEAM = 6;

@Injectable({ providedIn: 'root' })
export class TeamStore {
  private readonly ids = signal<number[]>(this.readIds());

  readonly count = computed(() => this.ids().length);

  readonly idList = computed(() => [...this.ids()]);

  readonly canAdd = computed(() => this.ids().length < MAX_TEAM);

  isOnTeam(id: number): boolean {
    return this.ids().includes(id);
  }

  add(id: number): boolean {
    if (this.ids().includes(id) || this.ids().length >= MAX_TEAM) {
      return false;
    }
    const next = [...this.ids(), id];
    this.ids.set(next);
    this.persist(next);
    return true;
  }

  remove(id: number): void {
    const next = this.ids().filter((x) => x !== id);
    this.ids.set(next);
    this.persist(next);
  }

  private persist(list: number[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  private readIds(): number[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter((x): x is number => typeof x === 'number').slice(0, MAX_TEAM);
    } catch {
      return [];
    }
  }
}
