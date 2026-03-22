export type ShopItemCategory = 'ball' | 'medicine' | 'battle' | 'other';

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ShopItemCategory;
  imageUrl: string;
}

export interface CartLine {
  item: ShopItem;
  quantity: number;
}
