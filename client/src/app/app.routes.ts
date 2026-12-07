import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

// Which page (component) to show for each URL
export const routes: Routes = [
  // TODO (Avanish): add Create and Edit with the auth guard
  { path: '', component: Home, title: 'StudySpot' },
  { path: 'login', component: Login, title: 'Login | StudySpot' },
  { path: 'register', component: Register, title: 'Register | StudySpot' }
];
