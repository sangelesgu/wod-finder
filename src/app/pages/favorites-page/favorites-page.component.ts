import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WodList } from '../../components/wod-list/wod-list.component';
import { FavoritesService } from '../../services/favorites.service';
import { WodService } from '../../services/wod.service';
import type { Wod } from '../../models/wod.model';

@Component({
  selector: 'app-favorites-page',
  imports: [RouterLink, WodList],
  templateUrl: './favorites-page.component.html',
  styleUrl: './favorites-page.component.scss',
})
export class FavoritesPage {
  private readonly wodService = inject(WodService);
  private readonly favoritesService = inject(FavoritesService);

  private readonly allWods = signal<Wod[]>([]);

  isLoading = true;

  get favoriteWods(): Wod[] {
    const favoriteIds = this.favoritesService.favorites();

    return this.allWods().filter((wod) => favoriteIds.includes(wod.id));
  }

  constructor() {
    this.wodService.getWods().subscribe({
      next: (wods) => {
        this.allWods.set(wods);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los favoritos:', error);
        this.isLoading = false;
      },
    });
  }
}
