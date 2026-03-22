import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  log(message: string, ...args: unknown[]): void {
    console.log(`[PokéHub] ${message}`, ...args);
  }

  error(message: string, ...args: unknown[]): void {
    console.error(`[PokéHub] ${message}`, ...args);
  }
}
