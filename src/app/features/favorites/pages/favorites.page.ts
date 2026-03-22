import { Component, computed, inject, OnInit, signal } from '@angular/core';
import type { PokemonSummary } from '../../../core/models/pokemon.model';
import { PokemonApiService } from '../../../core/services/api/pokemon-api.service';
import { PokemonDetailsPage } from '../../pokemon-details/pages/pokemon-details.page';
import { PokemonCardComponent } from '../../../shared/components/pokemon-card/pokemon-card.component';
import { FavoritesStore } from '../state/favorites.store';

@Component({
  standalone: true,
  selector: 'app-favorites-page',
  templateUrl: './favorites.page.html',
  styleUrl: './favorites.page.scss',
  imports: [PokemonCardComponent, PokemonDetailsPage],
})
export class FavoritesPage implements OnInit {
  private readonly api = inject(PokemonApiService);
  readonly favorites = inject(FavoritesStore);

  private readonly all = signal<PokemonSummary[]>([]);
  readonly loading = signal(true);

  readonly list = computed(() => {
    const set = this.favorites.idSet();
    return this.all().filter((p) => set.has(p.id));
  });

  readonly selectedId = signal<number | null>(null);

  ngOnInit(): void {
    this.api.loadGeneration1Summaries().subscribe({
      next: (list) => {
        this.all.set(list);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  openDetail(id: number): void {
    this.selectedId.set(id);
  }

  closeDetail(): void {
    this.selectedId.set(null);
  }
}
