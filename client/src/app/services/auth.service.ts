import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';

// Talks to our backend's /api/auth routes and remembers whether the user is logged in.
// The login token is saved in localStorage so it survives a page refresh.
// Used by the Login/Register pages, the navbar (logout) and the auth guard.
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/auth';

  // true when a token is saved. It's a signal, so anything that shows it
  // (like the navbar) updates by itself when we log in or out.
  isLoggedIn = signal(localStorage.getItem('token') !== null);

  // Create an account. The backend answers { message }.
  register(username: string, password: string) {
    return this.http.post<{ message: string }>(this.apiUrl + '/register', { username, password });
  }

  // Log in. The backend answers { token, username }; we save the token.
  login(username: string, password: string) {
    return this.http
      .post<{ token: string; username: string }>(this.apiUrl + '/login', { username, password })
      .pipe(
        tap(res => {
          localStorage.setItem('token', res.token);
          this.isLoggedIn.set(true);
        })
      );
  }

  // Log out: just forget the token. The backend keeps no login state, so there's nothing to call.
  logout() {
    localStorage.removeItem('token');
    this.isLoggedIn.set(false);
  }

  // The saved token, sent as "Authorization: Bearer <token>" on create/edit/delete requests
  getToken() {
    return localStorage.getItem('token');
  }
}
