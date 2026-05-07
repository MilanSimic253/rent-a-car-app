import { Routes } from '@angular/router';
import { CustomerDashboardComponent } from './components/customer-dashboard/customer-dashboard';
import { BookCarComponent } from './components/book-car/book-car';
import { GetBookingsComponent } from './components/get-bookings/get-bookings';
import { SearchCarComponent } from './components/search-car/search-car';
import { CustomerGuard } from '../../auth/guards/customer.guard';

export const CUSTOMER_ROUTES: Routes = [
  { path: 'dashboard', component: CustomerDashboardComponent, canActivate: [CustomerGuard] },
  { path: 'book_car/:id', component: BookCarComponent, canActivate: [CustomerGuard] },
  { path: 'bookings', component: GetBookingsComponent, canActivate: [CustomerGuard] },
  { path: 'search', component: SearchCarComponent, canActivate: [CustomerGuard] },
];
