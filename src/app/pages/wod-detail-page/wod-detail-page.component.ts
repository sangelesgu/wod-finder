import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Wod } from '../../models/wod.model';
import { WodService } from '../../services/wod.service';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-wod-detail-page',
  imports: [DatePipe, RouterLink],
  templateUrl: './wod-detail-page.component.html',
  styleUrl: './wod-detail-page.component.scss',
})
export class WodDetailPage implements OnInit {
  wod?: Wod;
  isLoading = false;
  errorMessage = '';

  private route = inject(ActivatedRoute);
  private wodService = inject(WodService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  activeTab = 'detalles';

  selectTab(tab: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.route.queryParamMap.subscribe((params) => {
      const tab = params.get('tab');
      this.activeTab = tab === 'fecha' ? 'fecha' : 'detalles';
      this.cdr.markForCheck();
    });

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'El identificador del entrenamiento no es válido.';
      return;
    }

    this.isLoading = true;

    this.wodService.getWodById(id).subscribe({
      next: (wod) => {
        this.wod = wod;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error al cargar el WOD:', error);
        this.errorMessage = 'No se ha podido cargar el entrenamiento.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }
}
