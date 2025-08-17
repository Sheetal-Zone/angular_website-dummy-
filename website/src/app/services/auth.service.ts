import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

// Interface for user data
export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

// Interface for login credentials
export interface LoginCredentials {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Mock user data for demonstration
  private readonly mockUsers = [
      { id: 1, email: 'user@example.com', password: 'password123', name: 'John Doe', role: 'user' },
      { id: 2, email: 'admin@example.com', password: 'admin123', name: 'Admin User', role: 'admin' }
  ];

  // BehaviorSubject to track authentication state
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  // Observable streams
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    console.log('AuthService initialized');
    // Check if user is already logged in (from localStorage)
    this.checkStoredAuth();
  }

  /**
   * Check if user is currently logged in
   * @returns boolean indicating login status
   */
  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Get current user data
   * @returns User object or null
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Authenticate user with email and password
   * @param credentials Login credentials
   * @returns Promise<boolean> indicating success/failure
   */
  async login(credentials: LoginCredentials): Promise<boolean> {
    console.log('Login attempt for:', credentials.email);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find user in mock data
      const user = this.mockUsers.find(u => 
        u.email === credentials.email && u.password === credentials.password
      );

      if (user) {
        // Create user object without password
        const userData: User = {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        };

        // Store authentication data
        localStorage.setItem('authToken', 'mock-jwt-token-' + user.id);
        localStorage.setItem('userData', JSON.stringify(userData));

        // Update authentication state
        this.isAuthenticatedSubject.next(true);
        this.currentUserSubject.next(userData);

        console.log('Login successful for user:', userData.name);
        return true;
      } else {
        console.log('Login failed: Invalid credentials');
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  }

  /**
   * Logout current user
   */
  logout(): void {
    console.log('Logout initiated');
    
    // Clear stored data
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');

    // Update authentication state
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null);

    // Navigate to login page
    this.router.navigate(['/login']);
  }

  /**
   * Check for stored authentication data on app initialization
   */
  private checkStoredAuth(): void {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        // Validate user data structure
        if (user && user.id && user.email && user.name && user.role) {
          this.isAuthenticatedSubject.next(true);
          this.currentUserSubject.next(user);
          console.log('Restored authentication for user:', user.name);
        } else {
          console.error('Invalid user data structure');
          this.logout();
        }
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        this.logout();
      }
    }
  }

  /**
   * Get authentication token
   * @returns string token or null
   */
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }
} 