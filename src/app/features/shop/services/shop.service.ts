import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import type { ShopItem, ShopItemCategory } from '../../../core/models/item.model';

const STORAGE_KEY = 'pokehub_shop_items';

@Injectable({ providedIn: 'root' })
export class ShopService {
  private readonly http = inject(HttpClient);
  readonly items = signal<ShopItem[]>([]);

  load(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as ShopItem[];
        if (Array.isArray(parsed) && parsed.length) {
          this.items.set(parsed);
          return;
        }
      } catch {
        /* fall through */
      }
    }
    this.http.get<ShopItem[]>('/assets/data/shop-items.json').subscribe({
      next: (data) => {
        this.items.set(data);
        this.persist(data);
      },
      error: () => {
        this.items.set([]);
      },
    });
  }

  replaceAll(next: ShopItem[]): void {
    this.items.set([...next]);
    this.persist(next);
  }

  upsert(item: ShopItem): void {
    const list = [...this.items()];
    const i = list.findIndex((x) => x.id === item.id);
    if (i >= 0) {
      list[i] = item;
    } else {
      list.push(item);
    }
    this.replaceAll(list);
  }

  delete(id: string): void {
    this.replaceAll(this.items().filter((x) => x.id !== id));
  }

  byCategory(category: ShopItemCategory | 'all'): ShopItem[] {
    const all = this.items();
    if (category === 'all') {
      return all;
    }
    return all.filter((x) => x.category === category);
  }

  private persist(list: ShopItem[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }
}
