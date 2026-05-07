import { Routes } from '@angular/router';
import { SignupComponent } from './auth/components/signup/signup';
import { LoginComponent } from './auth/components/login/login';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'register', component: SignupComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'admin',
    loadChildren: () =>
      import('./roles/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: 'customer',
    loadChildren: () =>
      import('./roles/customer/customer.routes').then(m => m.CUSTOMER_ROUTES)
  }
];
