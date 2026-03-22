import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'pokehub_favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesStore {
  private readonly ids = signal<number[]>(this.readIds());

  readonly idSet = computed(() => new Set(this.ids()));

  readonly count = computed(() => this.ids().length);

  isFavorite(id: number): boolean {
    return this.idSet().has(id);
  }

  toggle(id: number): void {
    const set = new Set(this.ids());
    if (set.has(id)) {
      set.delete(id);
    } else {
      set.add(id);
    }
    const next = [...set].sort((a, b) => a - b);
    this.ids.set(next);
    this.persist(next);
  }

  add(id: number): void {
    if (this.idSet().has(id)) {
      return;
    }
    const next = [...this.ids(), id].sort((a, b) => a - b);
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
      return parsed.filter((x): x is number => typeof x === 'number');
    } catch {
      return [];
    }
  }
}
