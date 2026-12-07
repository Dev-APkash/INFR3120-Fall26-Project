import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SessionService } from '../../services/session.service';

// Create page: a form for a new study session.
// Only logged-in users can reach it (see authGuard in app.routes.ts).
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-create',
  templateUrl: './create.html',
})
export class Create {
  private auth = inject(AuthService);
  private sessionService = inject(SessionService);
  private router = inject(Router);

  // Filled in by the form inputs through [(ngModel)]
  course = '';
  topic = '';
  date = ''; // "YYYY-MM-DDTHH:mm" from the datetime-local input (Toronto time)
  location = '';
  host = '';

  // Error from the backend, shown above the form (a signal so the page updates)
  error = signal('');

  // Send the new session to the backend, then go back to the Home page
  onSubmit() {
    this.error.set('');
    const data = {
      course: this.course,
      topic: this.topic,
      date: this.date,
      location: this.location,
      host: this.host
    };
    this.sessionService.create(data).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => {
        // 401 = the login token expired, so log out and go to the Login page
        if (err.status === 401) {
          this.auth.logout();
          this.router.navigate(['/login']);
        } else {
          this.error.set(err.error?.message || 'Could not create the study session.');
        }
      }
    });
  }
}
