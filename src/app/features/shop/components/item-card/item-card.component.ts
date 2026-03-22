import { Component, input, output } from '@angular/core';
import type { ShopItem } from '../../../../core/models/item.model';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [],
  templateUrl: './item-card.component.html',
  styleUrl: './item-card.component.scss',
})
export class ItemCardComponent {
  readonly item = input.required<ShopItem>();
  readonly addToCart = output<void>();
}
