import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class NoAuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (!this.authService.isAuthenticated()) {
      return true;
    }

    // Redirect to the correct dashboard based on role
    const role = this.authService.getCurrentUserRole();
    if (role === UserRole.Admin) {
      this.router.navigate(['/admin']);
    } else if (role === UserRole.Agent) {
      this.router.navigate(['/agent']);
    } else {
      this.router.navigate(['/dashboard']);
    }
    return false;
  }
}
