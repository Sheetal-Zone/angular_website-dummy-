import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Authentication guard function
 * Protects routes by checking if user is logged in
 * @returns boolean or redirects to login
 */
export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('AuthGuard checking authentication status');

  if (authService.isLoggedIn()) {
    console.log('AuthGuard: User is authenticated, allowing access');
    return true;
  } else {
    console.log('AuthGuard: User is not authenticated, redirecting to login');
    router.navigate(['/login']);
    return false;
  }
}; 