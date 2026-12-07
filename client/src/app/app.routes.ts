import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Create } from './pages/create/create';
import { Edit } from './pages/edit/edit';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { authGuard } from './guards/auth.guard';

// Which page (component) to show for each URL
export const routes: Routes = [
  { path: '', component: Home, title: 'StudySpot' },
  // canActivate: [authGuard] means only logged-in users can open these pages
  { path: 'create', component: Create, title: 'Create | StudySpot', canActivate: [authGuard] },
  { path: 'edit/:id', component: Edit, title: 'Edit | StudySpot', canActivate: [authGuard] },
  { path: 'login', component: Login, title: 'Login | StudySpot' },
  { path: 'register', component: Register, title: 'Register | StudySpot' },
  // Any other URL goes back to the Home page (must stay last)
  { path: '**', redirectTo: '' }
];
