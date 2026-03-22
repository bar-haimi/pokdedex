import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { ShopItem, ShopItemCategory } from '../../../core/models/item.model';
import { AdminService } from '../services/admin.service';

@Component({
  standalone: true,
  selector: 'app-admin-page',
  templateUrl: './admin.page.html',
  styleUrl: './admin.page.scss',
  imports: [FormsModule],
})
export class AdminPage implements OnInit {
  readonly admin = inject(AdminService);

  readonly draft = signal<ShopItem>(this.emptyDraft());
  readonly isNew = signal(true);

  readonly categories: { id: ShopItemCategory; label: string }[] = [
    { id: 'ball', label: 'כדורים' },
    { id: 'medicine', label: 'רפואה' },
    { id: 'battle', label: 'קרב' },
    { id: 'other', label: 'אחר' },
  ];

  ngOnInit(): void {
    this.admin.ensureLoaded();
  }

  items(): ShopItem[] {
    return this.admin.getItems();
  }

  startNew(): void {
    this.isNew.set(true);
    this.draft.set(this.emptyDraft());
  }

  edit(item: ShopItem): void {
    this.isNew.set(false);
    this.draft.set({ ...item });
  }

  save(): void {
    const d = this.draft();
    if (!d.name.trim() || d.price < 0) {
      return;
    }
    let row = { ...d };
    if (this.isNew()) {
      row = { ...row, id: `item-${crypto.randomUUID().slice(0, 8)}` };
    }
    this.admin.saveItem(row);
    this.startNew();
  }

  remove(id: string): void {
    this.admin.removeItem(id);
    if (this.draft().id === id) {
      this.startNew();
    }
  }

  updateDraft<K extends keyof ShopItem>(key: K, value: ShopItem[K]): void {
    this.draft.update((x) => ({ ...x, [key]: value }));
  }

  updatePrice(value: string | number): void {
    const n = typeof value === 'number' ? value : Number.parseFloat(String(value));
    this.updateDraft('price', Number.isFinite(n) ? n : 0);
  }

  private emptyDraft(): ShopItem {
    return {
      id: '',
      name: '',
      description: '',
      price: 0,
      category: 'other',
      imageUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png',
    };
  }
}
