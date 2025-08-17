import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <!-- Navigation Bar - Only show when user is logged in -->
      <nav class="nav" *ngIf="authService.isLoggedIn()">
        <div class="container">
          <ul class="nav-list">
            <li class="nav-item">
              <a routerLink="/home" routerLinkActive="active">Home</a>
            </li>
            <li class="nav-item">
              <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
            </li>
            <li class="nav-item">
              <a routerLink="/profile" routerLinkActive="active">Profile</a>
            </li>
            <li class="nav-item">
              <a routerLink="/feedback" routerLinkActive="active">Feedback</a>
            </li>
            <li class="nav-item">
              <button class="btn logout-btn" (click)="logout()" data-cy="logout-button">Logout</button>
            </li>
          </ul>
        </div>
      </nav>

      <!-- Main Content Area -->
      <main class="container">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
    }
  `]
})
export class AppComponent {
  constructor(public authService: AuthService) {
    console.log('AppComponent initialized');
  }

  /**
   * Handle user logout
   * Clears authentication data and redirects to login
   */
  logout(): void {
    console.log('Logout initiated');
    this.authService.logout();
  }
} 