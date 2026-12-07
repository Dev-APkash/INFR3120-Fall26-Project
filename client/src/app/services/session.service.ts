import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

// The shape of one study session, as the backend sends it
export interface StudySession {
  _id: string;
  course: string;
  topic: string;
  date: string; // ISO date text from the API, e.g. "2026-12-10T20:00:00.000Z"
  location: string;
  host: string;
}

// The five fields we send when creating or editing a session (no _id)
export type StudySessionData = Omit<StudySession, '_id'>;

// Talks to our backend's /api/sessions routes.
// Viewing is public; create, update and delete send the login token.
@Injectable({ providedIn: 'root' })
export class SessionService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private apiUrl = environment.apiUrl + '/sessions';

  // Builds the "Authorization: Bearer <token>" header that requireAuth on the backend checks
  private authHeaders() {
    return { headers: new HttpHeaders({ Authorization: 'Bearer ' + this.auth.getToken() }) };
  }

  // All sessions, soonest first (the backend sorts them)
  getAll() {
    return this.http.get<StudySession[]>(this.apiUrl);
  }

  // One session by its id (used by the Edit page)
  getOne(id: string) {
    return this.http.get<StudySession>(this.apiUrl + '/' + id);
  }

  // Create a session (login required)
  create(data: StudySessionData) {
    return this.http.post<StudySession>(this.apiUrl, data, this.authHeaders());
  }

  // Save changes to a session (login required)
  update(id: string, data: StudySessionData) {
    return this.http.put<StudySession>(this.apiUrl + '/' + id, data, this.authHeaders());
  }

  // Delete a session (login required)
  delete(id: string) {
    return this.http.delete<{ message: string }>(this.apiUrl + '/' + id, this.authHeaders());
  }
}
