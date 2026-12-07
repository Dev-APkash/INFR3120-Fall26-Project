import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

// Login page: sends the username and password to the backend,
// then goes to the Home page if they are correct.
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  // Filled in by the form inputs through [(ngModel)]
  username = '';
  password = '';

  // Error from the backend (e.g. "Wrong username or password."), shown above the form.
  // A signal, so the page updates when the reply arrives.
  error = signal('');

  onSubmit() {
    this.error.set('');
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => this.error.set(err.error?.message || 'Could not log in. Please try again.')
    });
  }
}
