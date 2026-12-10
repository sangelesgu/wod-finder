import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class App {
  private router = inject(Router);
  private authService = inject(AuthService);
  isAuthenticated = this.authService.isAuthenticated;
  currentPage = signal('Inicio');

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        if (event instanceof NavigationEnd) {
          this.updateCurrentPage(event.urlAfterRedirects);
        }
      });

    this.updateCurrentPage(this.router.url);
  }

  private updateCurrentPage(url: string): void {
    const path = url.split('?')[0];

    const pages: Record<string, string> = {
      '/home': 'Inicio',
      '/wods': 'Entrenamientos',
      '/favorites': 'Favoritos',
      '/about': 'Acerca de',
    };

    this.currentPage.set(pages[path] ?? 'Inicio');
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/home']);
  }
}
