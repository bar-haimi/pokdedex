import { Component, input, output } from '@angular/core';
import type { PokemonSummary } from '../../../core/models/pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [],
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.scss',
})
export class PokemonCardComponent {
  readonly pokemon = input.required<PokemonSummary>();
  readonly selected = output<void>();
}
