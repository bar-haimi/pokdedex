import { Component, inject, OnInit, signal } from '@angular/core';
import { PokemonDetailsPage } from '../../pokemon-details/pages/pokemon-details.page';
import { PokemonFilterComponent } from '../components/pokemon-filter/pokemon-filter.component';
import { PokemonListComponent } from '../components/pokemon-list/pokemon-list.component';
import { PokemonSearchComponent } from '../components/pokemon-search/pokemon-search.component';
import { PokedexService } from '../services/pokedex.service';
import { PokedexStore, type PokedexSort } from '../state/pokedex.store';

@Component({
  standalone: true,
  selector: 'app-pokedex-page',
  templateUrl: './pokedex.page.html',
  styleUrl: './pokedex.page.scss',
  imports: [
    PokemonSearchComponent,
    PokemonFilterComponent,
    PokemonListComponent,
    PokemonDetailsPage,
  ],
  providers: [PokedexStore, PokedexService],
})
export class PokedexPage implements OnInit {
  private readonly pokedex = inject(PokedexService);
  readonly store = inject(PokedexStore);

  readonly selectedId = signal<number | null>(null);

  readonly sortOptions: { value: PokedexSort; label: string }[] = [
    { value: 'id', label: 'מספר פוקידקס' },
    { value: 'name', label: 'שם' },
    { value: 'type', label: 'סוג' },
    { value: 'hp', label: 'חיים (סטט)' },
    { value: 'attack', label: 'התקפה' },
    { value: 'defense', label: 'הגנה' },
    { value: 'speed', label: 'מהירות' },
  ];

  ngOnInit(): void {
    this.pokedex.load();
  }

  openDetail(id: number): void {
    this.selectedId.set(id);
  }

  closeDetail(): void {
    this.selectedId.set(null);
  }

  onSortChange(event: Event): void {
    const v = (event.target as HTMLSelectElement).value as PokedexSort;
    this.store.setSort(v);
  }
}
