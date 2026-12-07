import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

// Which page (component) to show for each URL
export const routes: Routes = [
  // TODO (Avanish): add the Home page (path: ''), plus Create and Edit with the auth guard
  { path: 'login', component: Login, title: 'Login | StudySpot' },
  { path: 'register', component: Register, title: 'Register | StudySpot' }
];
