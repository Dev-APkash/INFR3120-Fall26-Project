import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SessionService, StudySession } from '../../services/session.service';

// Home page: the hero section and the table of upcoming study sessions.
// Edit/Delete buttons only show when the user is logged in.
@Component({
  imports: [RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  // protected so the template can call auth.isLoggedIn()
  protected auth = inject(AuthService);
  private sessionService = inject(SessionService);
  private router = inject(Router);

  // Data from the API is kept in signals, so the page updates when it arrives
  sessions = signal<StudySession[]>([]);
  loading = signal(true);
  error = signal('');

  // Runs once when the page opens
  ngOnInit() {
    this.loadSessions();
  }

  // Get all sessions from the backend and show them in the table
  loadSessions() {
    this.sessionService.getAll().subscribe({
      next: sessions => {
        this.sessions.set(sessions);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load study sessions. Please try again in a minute.');
        this.loading.set(false);
      }
    });
  }

  // Ask first, then delete the session and reload the table.
  // A 401 means the login token expired, so log out and go to the Login page.
  deleteSession(session: StudySession) {
    if (!confirm('Delete this study session?')) {
      return;
    }
    this.error.set('');
    this.sessionService.delete(session._id).subscribe({
      next: () => this.loadSessions(),
      error: err => {
        if (err.status === 401) {
          this.auth.logout();
          this.router.navigate(['/login']);
        } else {
          this.error.set(err.error?.message || 'Could not delete the study session.');
        }
      }
    });
  }

  // Show a date in Toronto time, e.g. "Dec 10, 2026, 3:00 p.m."
  formatDate(date: string) {
    return new Date(date).toLocaleString('en-CA', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/Toronto'
    });
  }
}
