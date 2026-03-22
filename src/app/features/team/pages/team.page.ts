import { Component, computed, inject, OnInit, signal } from '@angular/core';
import type { PokemonSummary } from '../../../core/models/pokemon.model';
import { PokemonApiService } from '../../../core/services/api/pokemon-api.service';
import { PokemonDetailsPage } from '../../pokemon-details/pages/pokemon-details.page';
import { PokemonCardComponent } from '../../../shared/components/pokemon-card/pokemon-card.component';
import { TeamStore } from '../state/team.store';
import { TeamService } from '../services/team.service';

@Component({
  standalone: true,
  selector: 'app-team-page',
  templateUrl: './team.page.html',
  styleUrl: './team.page.scss',
  imports: [PokemonCardComponent, PokemonDetailsPage],
})
export class TeamPage implements OnInit {
  private readonly api = inject(PokemonApiService);
  readonly team = inject(TeamStore);
  private readonly teamService = inject(TeamService);

  private readonly all = signal<PokemonSummary[]>([]);
  readonly loading = signal(true);

  readonly list = computed(() => {
    const order = this.team.idList();
    const map = new Map(this.all().map((p) => [p.id, p]));
    return order.map((id) => map.get(id)).filter((p): p is PokemonSummary => !!p);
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

  remove(id: number): void {
    this.teamService.remove(id);
  }

  openDetail(id: number): void {
    this.selectedId.set(id);
  }

  closeDetail(): void {
    this.selectedId.set(null);
  }
}
