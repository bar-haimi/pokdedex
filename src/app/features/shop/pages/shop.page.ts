import { Component, computed, inject, OnInit, signal } from '@angular/core';
import type { ShopItem, ShopItemCategory } from '../../../core/models/item.model';
import { CartStore } from '../state/cart.store';
import { ShopService } from '../services/shop.service';
import { ItemCardComponent } from '../components/item-card/item-card.component';

@Component({
  standalone: true,
  selector: 'app-shop-page',
  templateUrl: './shop.page.html',
  styleUrl: './shop.page.scss',
  imports: [ItemCardComponent],
})
export class ShopPage implements OnInit {
  readonly shop = inject(ShopService);
  readonly cart = inject(CartStore);

  readonly category = signal<ShopItemCategory | 'all'>('all');

  readonly categories: { id: ShopItemCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'הכל' },
    { id: 'ball', label: 'כדורים' },
    { id: 'medicine', label: 'רפואה' },
    { id: 'battle', label: 'קרב' },
    { id: 'other', label: 'אחר' },
  ];

  readonly filtered = computed(() => this.shop.byCategory(this.category()));

  ngOnInit(): void {
    this.shop.load();
  }

  setCategory(id: ShopItemCategory | 'all'): void {
    this.category.set(id);
  }

  addLine(item: ShopItem): void {
    this.cart.addItem(item);
  }

  inc(itemId: string): void {
    const line = this.cart.all().find((l) => l.item.id === itemId);
    if (line) {
      this.cart.setQuantity(itemId, line.quantity + 1);
    }
  }

  dec(itemId: string): void {
    const line = this.cart.all().find((l) => l.item.id === itemId);
    if (line) {
      this.cart.setQuantity(itemId, line.quantity - 1);
    }
  }

  removeLine(itemId: string): void {
    this.cart.remove(itemId);
  }
}
