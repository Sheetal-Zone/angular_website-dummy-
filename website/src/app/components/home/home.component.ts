import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home-container">
      <div class="card">
        <h1 class="page-title">Welcome to Angular Web App</h1>
        
        <!-- User Welcome Section -->
        <div class="welcome-section" *ngIf="currentUser">
          <h2>Hello, {{ currentUser.name }}!</h2>
          <p>Welcome back to your dashboard. You are logged in as a <strong>{{ currentUser.role }}</strong>.</p>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <h3>Quick Actions</h3>
          <div class="action-grid">
            <div class="action-card" (click)="navigateTo('/dashboard')">
              <div class="action-icon">📊</div>
              <h4>Dashboard</h4>
              <p>View your analytics and statistics</p>
            </div>
            
            <div class="action-card" (click)="navigateTo('/profile')">
              <div class="action-icon">👤</div>
              <h4>Profile</h4>
              <p>View and manage your profile</p>
            </div>
            
            <div class="action-card" (click)="navigateTo('/feedback')">
              <div class="action-icon">💬</div>
              <h4>Feedback</h4>
              <p>Submit feedback and suggestions</p>
            </div>
          </div>
        </div>

        <!-- Application Features -->
        <div class="features-section">
          <h3>Application Features</h3>
          <ul class="features-list">
            <li>✅ Secure authentication with route guards</li>
            <li>✅ Form validation and submission</li>
            <li>✅ API integration with error handling</li>
            <li>✅ Responsive design with modern UI</li>
            <li>✅ Navigation between multiple pages</li>
            <li>✅ Loading states and user feedback</li>
          </ul>
        </div>

        <!-- Demo Information -->
        <div class="demo-info">
          <h3>Demo Information</h3>
          <p>This is a demonstration Angular application showcasing:</p>
          <ul>
            <li><strong>Login System:</strong> Mock authentication with demo credentials</li>
            <li><strong>Form Handling:</strong> Feedback form with validation</li>
            <li><strong>API Integration:</strong> Simulated API calls with proper response handling</li>
            <li><strong>Navigation:</strong> Protected routes with authentication guards</li>
            <li><strong>State Management:</strong> User authentication state management</li>
            <li><strong>Modern UI:</strong> Responsive design with clean components</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 20px 0;
    }

    .welcome-section {
      text-align: center;
      margin-bottom: 40px;
      padding: 30px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 10px;
    }

    .welcome-section h2 {
      margin-bottom: 10px;
      font-size: 2em;
    }

    .quick-actions {
      margin-bottom: 40px;
    }

    .quick-actions h3 {
      color: #333;
      margin-bottom: 20px;
      text-align: center;
    }

    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .action-card {
      background: white;
      border: 2px solid #f0f0f0;
      border-radius: 10px;
      padding: 30px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .action-card:hover {
      border-color: #667eea;
      transform: translateY(-5px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }

    .action-icon {
      font-size: 3em;
      margin-bottom: 15px;
    }

    .action-card h4 {
      color: #333;
      margin-bottom: 10px;
    }

    .action-card p {
      color: #666;
      font-size: 14px;
    }

    .features-section {
      margin-bottom: 40px;
    }

    .features-section h3 {
      color: #333;
      margin-bottom: 20px;
      text-align: center;
    }

    .features-list {
      list-style: none;
      padding: 0;
    }

    .features-list li {
      padding: 10px 0;
      border-bottom: 1px solid #eee;
      font-size: 16px;
    }

    .features-list li:last-child {
      border-bottom: none;
    }

    .demo-info {
      background: #f8f9fa;
      padding: 30px;
      border-radius: 10px;
      border-left: 4px solid #667eea;
    }

    .demo-info h3 {
      color: #667eea;
      margin-bottom: 15px;
    }

    .demo-info ul {
      margin-top: 15px;
      padding-left: 20px;
    }

    .demo-info li {
      margin-bottom: 8px;
      line-height: 1.6;
    }
  `]
})
export class HomeComponent implements OnInit {
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    console.log('HomeComponent initialized');
  }

  ngOnInit(): void {
    // Get current user data
    this.currentUser = this.authService.getCurrentUser();
    console.log('Current user:', this.currentUser);
  }

  /**
   * Navigate to specified route
   * @param route Route path to navigate to
   */
  navigateTo(route: string): void {
    console.log('Navigating to:', route);
    this.router.navigate([route]);
  }
} 