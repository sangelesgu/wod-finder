import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss',
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  username = '';
  password = '';
  errorMessage = '';

  login(): void {
    const authenticated = this.authService.login(this.username, this.password);

    if (!authenticated) {
      this.errorMessage = 'Usuario o contraseña incorrectos.';
      return;
    }

    const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/favorites';

    this.router.navigateByUrl(returnUrl);
  }
}
