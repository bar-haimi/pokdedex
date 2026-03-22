import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, from, mergeMap, toArray } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import type { PokeApiPokemonDto, PokemonDetail, PokemonSummary } from '../../models/pokemon.model';

const API = 'https://pokeapi.co/api/v2/pokemon';
const GEN1_COUNT = 151;

@Injectable({ providedIn: 'root' })
export class PokemonApiService {
  private readonly http = inject(HttpClient);
  private cache: Observable<PokemonSummary[]> | null = null;

  /** All Gen 1 summaries (cached) */
  loadGeneration1Summaries(): Observable<PokemonSummary[]> {
    if (!this.cache) {
      this.cache = this.fetchAllSummaries().pipe(shareReplay(1));
    }
    return this.cache;
  }

  getPokemonDetail(id: number): Observable<PokemonDetail> {
    return this.http.get<PokeApiPokemonDto>(`${API}/${id}`).pipe(map((dto) => mapDtoToDetail(dto)));
  }

  private fetchAllSummaries(): Observable<PokemonSummary[]> {
    const ids = Array.from({ length: GEN1_COUNT }, (_, i) => i + 1);
    return from(ids).pipe(
      mergeMap((id) => this.http.get<PokeApiPokemonDto>(`${API}/${id}`), 10),
      map(mapDtoToSummary),
      toArray(),
    );
  }
}

function mapDtoToSummary(dto: PokeApiPokemonDto): PokemonSummary {
  return {
    id: dto.id,
    name: dto.name,
    imageUrl:
      dto.sprites.other?.['official-artwork']?.front_default ??
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${dto.id}.png`,
    types: dto.types.map((t) => t.type.name),
    stats: Object.fromEntries(dto.stats.map((s) => [s.stat.name, s.base_stat])),
  };
}

function mapDtoToDetail(dto: PokeApiPokemonDto): PokemonDetail {
  const base = mapDtoToSummary(dto);
  return {
    ...base,
    abilities: dto.abilities.map((a) => ({
      name: a.ability.name,
      isHidden: a.is_hidden,
    })),
    heightM: dto.height / 10,
    weightKg: dto.weight / 10,
  };
}
