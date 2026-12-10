import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly storageKey = 'wod-finder-favorites';

  private readonly favoriteIds = signal<number[]>(this.loadFavorites());

  readonly favorites = this.favoriteIds.asReadonly();

  isFavorite(wodId: number): boolean {
    return this.favoriteIds().includes(wodId);
  }

  toggleFavorite(wodId: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(wodId) ? ids.filter((id) => id !== wodId) : [...ids, wodId],
    );

    this.saveFavorites();
  }

  private loadFavorites(): number[] {
    try {
      const stored = localStorage.getItem(this.storageKey);

      if (!stored) {
        return [];
      }

      const ids: unknown = JSON.parse(stored);

      return Array.isArray(ids)
        ? ids.filter((id): id is number => Number.isInteger(id) && id > 0)
        : [];
    } catch {
      return [];
    }
  }

  private saveFavorites(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.favoriteIds()));
  }
}
