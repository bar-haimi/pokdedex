import { Injectable, inject } from '@angular/core';
import type { ShopItem } from '../../../core/models/item.model';
import { ShopService } from '../../shop/services/shop.service';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly shop = inject(ShopService);

  getItems(): ShopItem[] {
    return this.shop.items();
  }

  saveItem(item: ShopItem): void {
    this.shop.upsert(item);
  }

  removeItem(id: string): void {
    this.shop.delete(id);
  }

  ensureLoaded(): void {
    if (!this.shop.items().length) {
      this.shop.load();
    }
  }
}
