import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

// Register page: creates a new account (saved in MongoDB Atlas by the backend),
// then tells the user to log in.
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-register',
  templateUrl: './register.html',
})
export class Register {
  private auth = inject(AuthService);

  // Filled in by the form inputs through [(ngModel)]
  username = '';
  password = '';

  // Messages shown above the form. Signals, so the page updates when the reply arrives.
  error = signal('');
  success = signal('');

  onSubmit() {
    this.error.set('');
    this.success.set('');
    this.auth.register(this.username, this.password).subscribe({
      next: res => {
        this.success.set(res.message);
        this.username = '';
        this.password = '';
      },
      error: err => this.error.set(err.error?.message || 'Could not register. Please try again.')
    });
  }
}
