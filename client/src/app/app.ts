import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

// The root component: the header (with the navbar), the current page (router-outlet) and the footer
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  // protected so the template can read auth.isLoggedIn() to choose Login or Logout
  protected auth = inject(AuthService);
  private router = inject(Router);

  // Navbar Logout button: forget the login token, then go to the Home page
  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
