import { Component, Input, ChangeDetectionStrategy, inject } from '@angular/core';
import { WodCategoryComponent } from '../wod-category/wod-category.component';
import { FavoritesService } from '../../services/favorites.service';
import type { Wod } from '../../models/wod.model';

@Component({
  selector: 'app-wod-card',
  imports: [WodCategoryComponent],
  templateUrl: './wod-card.component.html',
  styleUrl: './wod-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WodCardComponent {
  @Input({ required: true }) wod!: Wod;

  private readonly favoritesService = inject(FavoritesService);

  isFavorite(): boolean {
    return this.favoritesService.isFavorite(this.wod.id);
  }

  toggleFavorite(event: Event): void {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(this.wod.id);
  }
}
