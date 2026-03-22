import { Injectable, computed, signal } from '@angular/core';
import type { CartLine, ShopItem } from '../../../core/models/item.model';

@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly lines = signal<CartLine[]>([]);

  readonly all = computed(() => this.lines());

  readonly totalQuantity = computed(() =>
    this.lines().reduce((sum, l) => sum + l.quantity, 0),
  );

  readonly totalPrice = computed(() =>
    this.lines().reduce((sum, l) => sum + l.item.price * l.quantity, 0),
  );

  addItem(item: ShopItem): void {
    const list = [...this.lines()];
    const found = list.find((l) => l.item.id === item.id);
    if (found) {
      found.quantity += 1;
    } else {
      list.push({ item, quantity: 1 });
    }
    this.lines.set(list);
  }

  setQuantity(itemId: string, quantity: number): void {
    if (quantity < 1) {
      this.remove(itemId);
      return;
    }
    const list = this.lines().map((l) =>
      l.item.id === itemId ? { ...l, quantity } : l,
    );
    this.lines.set(list);
  }

  remove(itemId: string): void {
    this.lines.set(this.lines().filter((l) => l.item.id !== itemId));
  }

  clear(): void {
    this.lines.set([]);
  }
}
