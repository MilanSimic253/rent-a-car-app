import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router
} from '@angular/router';
import { StorageService } from '../services/storage/storage';

@Injectable({
  providedIn: 'root'
})
export class CustomerGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    if (StorageService.isCustomerLoggedIn()) {
      return true; // Dozvoli pristup
    }

    // Običan alert umesto ng-zorro poruke
    alert('You must be logged in as Customer');
    this.router.navigateByUrl('/login');
    return false;
  }
}
