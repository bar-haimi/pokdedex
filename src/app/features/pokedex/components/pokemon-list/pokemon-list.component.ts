import { Component, inject, output } from '@angular/core';
import { PokemonCardComponent } from '../../../../shared/components/pokemon-card/pokemon-card.component';
import { PokedexStore } from '../../state/pokedex.store';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [PokemonCardComponent],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.scss',
})
export class PokemonListComponent {
  readonly store = inject(PokedexStore);
  readonly openDetail = output<number>();
}
