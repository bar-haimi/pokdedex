import { Injectable, computed, signal } from '@angular/core';
import type { PokemonSummary } from '../../../core/models/pokemon.model';

export type PokedexSort = 'id' | 'name' | 'type' | 'hp' | 'attack' | 'defense' | 'speed';

@Injectable()
export class PokedexStore {
  readonly all = signal<PokemonSummary[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly query = signal('');
  readonly selectedTypes = signal<Set<string>>(new Set());
  readonly sort = signal<PokedexSort>('id');

  readonly filtered = computed(() => {
    let rows = this.all();
    const q = this.query().trim().toLowerCase();
    if (q) {
      rows = rows.filter((p) => p.name.toLowerCase().includes(q));
    }
    const types = this.selectedTypes();
    if (types.size > 0) {
      rows = rows.filter((p) => p.types.some((t) => types.has(t)));
    }
    const sort = this.sort();
    const copy = [...rows];
    copy.sort((a, b) => comparePokemon(a, b, sort));
    return copy;
  });

  setAll(list: PokemonSummary[]): void {
    this.all.set(list);
  }

  setQuery(value: string): void {
    this.query.set(value);
  }

  toggleType(typeId: string): void {
    const next = new Set(this.selectedTypes());
    if (next.has(typeId)) {
      next.delete(typeId);
    } else {
      next.add(typeId);
    }
    this.selectedTypes.set(next);
  }

  setSort(value: PokedexSort): void {
    this.sort.set(value);
  }
}

function comparePokemon(a: PokemonSummary, b: PokemonSummary, sort: PokedexSort): number {
  switch (sort) {
    case 'id':
      return a.id - b.id;
    case 'name':
      return a.name.localeCompare(b.name, 'he');
    case 'type':
      return (a.types[0] ?? '').localeCompare(b.types[0] ?? '', 'he');
    case 'hp':
      return (b.stats['hp'] ?? 0) - (a.stats['hp'] ?? 0);
    case 'attack':
      return (b.stats['attack'] ?? 0) - (a.stats['attack'] ?? 0);
    case 'defense':
      return (b.stats['defense'] ?? 0) - (a.stats['defense'] ?? 0);
    case 'speed':
      return (b.stats['speed'] ?? 0) - (a.stats['speed'] ?? 0);
    default:
      return 0;
  }
}
