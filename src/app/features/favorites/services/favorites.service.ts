import { Injectable, inject } from '@angular/core';
import { FavoritesStore } from '../state/favorites.store';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly store = inject(FavoritesStore);

  toggle(id: number): void {
    this.store.toggle(id);
  }

  add(id: number): void {
    this.store.add(id);
  }

  isFavorite(id: number): boolean {
    return this.store.isFavorite(id);
  }
}
