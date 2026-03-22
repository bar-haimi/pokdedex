import { Injectable, inject } from '@angular/core';
import { TeamStore } from '../state/team.store';

@Injectable({ providedIn: 'root' })
export class TeamService {
  private readonly store = inject(TeamStore);

  add(id: number): boolean {
    return this.store.add(id);
  }

  remove(id: number): void {
    this.store.remove(id);
  }

  isOnTeam(id: number): boolean {
    return this.store.isOnTeam(id);
  }
}
