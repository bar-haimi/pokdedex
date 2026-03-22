import { Component, inject } from '@angular/core';
import { SearchBarComponent } from '../../../../shared/components/search-bar/search-bar.component';
import { PokedexStore } from '../../state/pokedex.store';

@Component({
  selector: 'app-pokemon-search',
  standalone: true,
  imports: [SearchBarComponent],
  template: `
    <app-search-bar [query]="store.query()" (queryChange)="store.setQuery($event)" />
  `,
})
export class PokemonSearchComponent {
  readonly store = inject(PokedexStore);
}
