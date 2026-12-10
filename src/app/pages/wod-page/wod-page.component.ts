import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { WodList } from '../../components/wod-list/wod-list.component';
import { WodFilters, WodFilter } from '../../components/wod-filters/wod-filters.component';
import type { Wod } from '../../models/wod.model';
import { WodService } from '../../services/wod.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-wod-page',
  imports: [WodList, WodFilters, DatePipe],
  templateUrl: './wod-page.component.html',
  styleUrl: './wod-page.component.scss',
})
export class WodPage implements OnInit {
  public appName = 'Wod-Finder';

  wods: Wod[] = [];
  filteredWods: Wod[] = [];
  selectedWod?: Wod;
  isLoading = false;
  selectedCategory: WodFilter['category'] = 'Todas';
  lastFilters?: WodFilter;

  currentFilters: WodFilter = {
    search: '',
    category: 'Todas',
  };

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  errorMessage = '';

  constructor(private wodService: WodService) {}

  ngOnInit(): void {
    this.wodService.searchResults$.subscribe({
      next: (wods) => {
        this.filteredWods = wods.filter(
          (wod) => this.selectedCategory === 'Todas' || wod.category === this.selectedCategory,
        );
        this.isLoading = false;
        this.errorMessage = '';
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error al buscar WOD:', error);
        this.errorMessage = 'No se han podido buscar los entrenamientos.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });

    this.wodService.searchError$.subscribe((error) => {
      if (error) {
        this.errorMessage = error;
        this.isLoading = false;
      } else {
        this.errorMessage = '';
      }
      this.cdr.markForCheck();
    });

    this.route.queryParamMap.subscribe((params) => {
      const search = params.get('search') ?? '';
      const categoryParam = params.get('category');

      const validCategories: WodFilter['category'][] = [
        'Todas',
        'AMRAP',
        'EMOM',
        'For Time',
        'Chipper',
      ];

      const category = validCategories.includes(categoryParam as WodFilter['category'])
        ? (categoryParam as WodFilter['category'])
        : 'Todas';

      this.currentFilters = { search, category };
      this.lastFilters = this.currentFilters;
      this.selectedCategory = category;

      if (search.trim()) {
        this.wodService.searchWods(search.trim());
      } else {
        this.loadWods();
      }
    });
  }

  loadWods(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.wodService.getWods().subscribe({
      next: (wods) => {
        this.wods = wods;
        this.filteredWods = wods.filter(
          (wod) => this.selectedCategory === 'Todas' || wod.category === this.selectedCategory,
        );
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.cdr.markForCheck();
        console.error('Error al cargar los WOD:', error);
        this.errorMessage = 'No se han podido cargar los WOD.';
        this.isLoading = false;
      },
    });
  }

  onFiltersChanged(filters: WodFilter): void {
    this.lastFilters = filters;
    this.selectedCategory = filters.category;
    this.isLoading = true;
    this.errorMessage = '';

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        search: filters.search.trim() || null,
        category: filters.category === 'Todas' ? null : filters.category,
      },
    });
  }

  onWodSelected(wod: Wod): void {
    this.router.navigate(['/wods', wod.id]);
  }

  retryLastQuery(): void {
    if (this.lastFilters) {
      this.onFiltersChanged(this.lastFilters);
    } else {
      this.loadWods();
    }
  }
}
