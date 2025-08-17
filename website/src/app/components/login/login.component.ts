import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, LoginCredentials } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="card login-card">
        <h1 class="page-title">Welcome Back</h1>
        
        <!-- Login Form -->
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm" class="login-form" novalidate>
          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              data-cy="email-input"
              [(ngModel)]="credentials.email"
              #email="ngModel"
              required
              email
              class="form-control"
              [class.error-input]="email.invalid && email.touched"
              placeholder="Enter your email"
              (input)="onInputChange()"
            />
            <div class="error" *ngIf="email.invalid && (email.touched || email.dirty)">
              <span *ngIf="email.errors?.['required']">Email is required</span>
              <span *ngIf="email.errors?.['email']">Please enter a valid email</span>
            </div>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              data-cy="password-input"
              [(ngModel)]="credentials.password"
              #password="ngModel"
              required
              minlength="6"
              class="form-control"
              [class.error-input]="password.invalid && password.touched"
              placeholder="Enter your password"
              (input)="onInputChange()"
            />
            <div class="error" *ngIf="password.invalid && (password.touched || password.dirty)">
              <span *ngIf="password.errors?.['required']">Password is required</span>
              <span *ngIf="password.errors?.['minlength']">Password must be at least 6 characters</span>
            </div>
          </div>

          <!-- Loading State -->
          <div class="loading" *ngIf="isLoading">
            <p>Logging in...</p>
          </div>

          <!-- Error Message -->
          <div class="error" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>

          <!-- Success Message -->
          <div class="success" *ngIf="successMessage">
            {{ successMessage }}
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="btn login-btn"
            data-cy="login-button"
            [disabled]="isLoading || !credentials.email || !credentials.password"
          >
            {{ isLoading ? 'Logging in...' : 'Login' }}
          </button>
        </form>

        <!-- Demo Credentials -->
        <div class="demo-info">
          <h3>Demo Credentials:</h3>
          <p><strong>User:</strong> user&#64;example.com / password123</p>
          <p><strong>Admin:</strong> admin&#64;example.com / admin123</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }

    .login-card {
      max-width: 400px;
      width: 100%;
    }

    .login-form {
      margin-top: 20px;
    }

    .login-btn {
      width: 100%;
      margin-top: 20px;
    }

    .error-input {
      border-color: #e74c3c !important;
    }

    .demo-info {
      margin-top: 30px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #667eea;
    }

    .demo-info h3 {
      color: #667eea;
      margin-bottom: 10px;
    }

    .demo-info p {
      margin: 5px 0;
      font-size: 14px;
    }
  `]
})
export class LoginComponent {
  // Form credentials
  credentials: LoginCredentials = {
    email: '',
    password: ''
  };

  // Component state
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    console.log('LoginComponent initialized');
  }

  /**
   * Handle form submission
   * Validates credentials and attempts login
   */
  async onSubmit(): Promise<void> {
    console.log('Login form submitted');
    
    // Reset messages
    this.errorMessage = '';
    this.successMessage = '';
    
    // Mark fields as touched to trigger validation
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    
    if (emailInput) emailInput.dispatchEvent(new Event('blur'));
    if (passwordInput) passwordInput.dispatchEvent(new Event('blur'));
    
    // Validate form
    if (!this.credentials.email || !this.credentials.password) {
      this.errorMessage = 'Please fill in all fields';
      console.log('Form validation failed: Missing fields');
      return;
    }

    // Set loading state
    this.isLoading = true;
    console.log('Attempting login with email:', this.credentials.email);

    try {
      // Attempt login
      const success = await this.authService.login(this.credentials);
      
      if (success) {
        this.successMessage = 'Login successful! Redirecting...';
        console.log('Login successful, redirecting to home');
        
        // Redirect to home page after short delay
        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 2000); // Increased delay to ensure message is visible
      } else {
        this.errorMessage = 'Invalid email or password. Please try again.';
        console.log('Login failed: Invalid credentials');
      }
    } catch (error) {
      this.errorMessage = 'An error occurred during login. Please try again.';
      console.error('Login error:', error);
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Clear error message when user starts typing
   */
  onInputChange(): void {
    if (this.errorMessage) {
      this.errorMessage = '';
    }
    if (this.successMessage) {
      this.successMessage = '';
    }
  }
} 