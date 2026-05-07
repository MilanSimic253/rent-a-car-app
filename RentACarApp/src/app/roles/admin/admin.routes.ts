import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { PostCarComponent } from './components/post-car/post-car';
import { UpdateCarComponent } from './components/update-car/update-car';
import { GetBookingsComponent } from './components/get-bookings/get-bookings';
import { SearchCarComponent } from './components/search-car/search-car';
import { AdminGuard } from '../../auth/guards/admin.guard';

export const ADMIN_ROUTES: Routes = [
  { path: 'dashboard', component: AdminDashboardComponent, canActivate: [AdminGuard] },
  { path: 'car', component: PostCarComponent, canActivate: [AdminGuard] },
  { path: 'car/:id/edit', component: UpdateCarComponent, canActivate: [AdminGuard] },
  { path: 'bookings', component: GetBookingsComponent, canActivate: [AdminGuard] },
  { path: 'car/search', component: SearchCarComponent, canActivate: [AdminGuard] },
];
