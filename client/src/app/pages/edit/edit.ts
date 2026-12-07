import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SessionService } from '../../services/session.service';

// Edit page: loads one study session into the form and saves the changes.
// Only logged-in users can reach it (see authGuard in app.routes.ts).
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-edit',
  templateUrl: './edit.html',
})
export class Edit implements OnInit {
  private auth = inject(AuthService);
  private sessionService = inject(SessionService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // The session's id, taken from the URL (/edit/:id)
  private id = '';

  // Filled in from the saved session, then changed by the form inputs through [(ngModel)]
  course = '';
  topic = '';
  date = ''; // "YYYY-MM-DDTHH:mm" for the datetime-local input (Toronto time)
  location = '';
  host = '';

  // true once the session has loaded, so the form is only shown with its values filled in
  loaded = signal(false);
  error = signal('');

  // Runs once when the page opens: load the session and fill the form
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.sessionService.getOne(this.id).subscribe({
      next: s => {
        this.course = s.course;
        this.topic = s.topic;
        this.date = this.toInputDate(s.date);
        this.location = s.location;
        this.host = s.host;
        this.loaded.set(true);
      },
      error: err => this.error.set(err.error?.message || 'Could not load the study session.')
    });
  }

  // The datetime-local input needs "YYYY-MM-DDTHH:mm" in Toronto time.
  // 'sv-SE' formats dates as "YYYY-MM-DD HH:mm:ss", so we keep 16 characters and swap the space for a "T".
  toInputDate(date: string) {
    return new Date(date)
      .toLocaleString('sv-SE', { timeZone: 'America/Toronto' })
      .slice(0, 16)
      .replace(' ', 'T');
  }

  // Send the changes to the backend, then go back to the Home page
  onSubmit() {
    this.error.set('');
    const data = {
      course: this.course,
      topic: this.topic,
      date: this.date,
      location: this.location,
      host: this.host
    };
    this.sessionService.update(this.id, data).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => {
        // 401 = the login token expired, so log out and go to the Login page
        if (err.status === 401) {
          this.auth.logout();
          this.router.navigate(['/login']);
        } else {
          this.error.set(err.error?.message || 'Could not save the study session.');
        }
      }
    });
  }
}
