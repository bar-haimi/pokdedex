import { Component, inject, input, output, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap, tap } from 'rxjs';
import type { PokemonDetail } from '../../../core/models/pokemon.model';
import { PokemonApiService } from '../../../core/services/api/pokemon-api.service';
import { FavoritesStore } from '../../favorites/state/favorites.store';
import { TeamStore } from '../../team/state/team.store';

const STAT_LABELS: Record<string, string> = {
  hp: 'חיים',
  attack: 'התקפה',
  defense: 'הגנה',
  'special-attack': 'התקפה מיוחדת',
  'special-defense': 'הגנה מיוחדת',
  speed: 'מהירות',
};

@Component({
  standalone: true,
  selector: 'app-pokemon-details-page',
  templateUrl: './pokemon-details.page.html',
  styleUrl: './pokemon-details.page.scss',
})
export class PokemonDetailsPage {
  readonly pokemonId = input.required<number>();
  readonly closed = output<void>();

  private readonly api = inject(PokemonApiService);
  readonly favorites = inject(FavoritesStore);
  readonly team = inject(TeamStore);

  readonly detail = signal<PokemonDetail | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly teamHint = signal<string | null>(null);

  readonly statLabels = STAT_LABELS;

  constructor() {
    toObservable(this.pokemonId)
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
          this.teamHint.set(null);
        }),
        switchMap((id) =>
          this.api.getPokemonDetail(id).pipe(
            catchError(() => {
              this.error.set('טעינת פרטי הפוקימון נכשלה');
              return of(null);
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((d) => {
        this.detail.set(d);
        this.loading.set(false);
      });
  }

  statEntries(detail: PokemonDetail): { key: string; label: string; value: number }[] {
    return Object.entries(detail.stats).map(([key, value]) => ({
      key,
      label: STAT_LABELS[key] ?? key,
      value,
    }));
  }

  close(): void {
    this.closed.emit();
  }

  toggleFavorite(): void {
    const d = this.detail();
    if (d) {
      this.favorites.toggle(d.id);
    }
  }

  addToTeam(): void {
    const d = this.detail();
    if (!d) {
      return;
    }
    const ok = this.team.add(d.id);
    if (!ok) {
      this.teamHint.set(
        this.team.isOnTeam(d.id) ? 'הפוקימון כבר בצוות' : 'הצוות מלא (עד 6 פוקימונים)',
      );
    } else {
      this.teamHint.set('נוסף לצוות');
    }
  }
}
