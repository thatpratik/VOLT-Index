import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private readonly searchQuery = signal('');

  readonly query = this.searchQuery.asReadonly();

  setQuery(value: string): void {
    this.searchQuery.set(value);
  }

  clear(): void {
    this.searchQuery.set('');
  }
}
