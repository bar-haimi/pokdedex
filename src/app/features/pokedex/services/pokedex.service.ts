import { Injectable, inject } from '@angular/core';
import { PokemonApiService } from '../../../core/services/api/pokemon-api.service';
import { LoggerService } from '../../../core/services/logger.service';
import { PokedexStore } from '../state/pokedex.store';

@Injectable()
export class PokedexService {
  private readonly api = inject(PokemonApiService);
  private readonly store = inject(PokedexStore);
  private readonly logger = inject(LoggerService);

  load(): void {
    this.store.loading.set(true);
    this.store.error.set(null);
    this.api.loadGeneration1Summaries().subscribe({
      next: (list) => {
        this.store.setAll(list);
        this.store.loading.set(false);
      },
      error: (err: unknown) => {
        this.logger.error('Failed to load Pokémon', err);
        this.store.error.set('טעינת הפוקימונים נכשלה. נסה לרענן את הדף.');
        this.store.loading.set(false);
      },
    });
  }
}
