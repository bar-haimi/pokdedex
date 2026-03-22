import { Component, inject } from '@angular/core';
import { POKEMON_TYPE_OPTIONS } from '../../../../core/constants/pokemon-types';
import { PokedexStore } from '../../state/pokedex.store';

@Component({
  selector: 'app-pokemon-filter',
  standalone: true,
  imports: [],
  templateUrl: './pokemon-filter.component.html',
  styleUrl: './pokemon-filter.component.scss',
})
export class PokemonFilterComponent {
  readonly store = inject(PokedexStore);
  readonly typeOptions = POKEMON_TYPE_OPTIONS;

  isOn(id: string): boolean {
    return this.store.selectedTypes().has(id);
  }

  toggle(id: string): void {
    this.store.toggleType(id);
  }
}
