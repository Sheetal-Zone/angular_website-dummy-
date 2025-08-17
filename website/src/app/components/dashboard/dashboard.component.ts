import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, UserProfile, ApiResponse } from '../../services/api.service';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <div class="card">
        <h1 class="page-title">Dashboard</h1>
        
        <!-- Dashboard Stats -->
        <div class="stats-grid" *ngIf="dashboardData">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-content">
              <h3>{{ dashboardData.totalUsers.toLocaleString() }}</h3>
              <p>Total Users</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">✅</div>
            <div class="stat-content">
              <h3>{{ dashboardData.activeUsers.toLocaleString() }}</h3>
              <p>Active Users</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">📁</div>
            <div class="stat-content">
              <h3>{{ dashboardData.totalProjects }}</h3>
              <p>Total Projects</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">🎯</div>
            <div class="stat-content">
              <h3>{{ dashboardData.completedProjects }}</h3>
              <p>Completed</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">💰</div>
            <div class="stat-content">
              <h3>{{ dashboardData.revenue.toLocaleString() }}</h3>
              <p>Revenue</p>
            </div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">📈</div>
            <div class="stat-content">
              <h3>{{ dashboardData.growthRate }}%</h3>
              <p>Growth Rate</p>
            </div>
          </div>
        </div>

        <!-- Get Profile Button Section -->
        <div class="profile-section">
          <h3>User Profile Management</h3>
          <p>Click the button below to fetch and display your profile information from the API.</p>
          
          <button 
            class="btn profile-btn" 
            data-cy="get-profile-button"
            (click)="getUserProfile()"
            [disabled]="isLoadingProfile"
          >
            {{ isLoadingProfile ? 'Loading Profile...' : 'Get Profile' }}
          </button>

          <!-- Loading State -->
          <div class="loading" *ngIf="isLoadingProfile">
            <p>Fetching profile data...</p>
          </div>

          <!-- Error Message -->
          <div class="error" *ngIf="profileError">
            {{ profileError }}
          </div>

          <!-- Profile Display -->
          <div class="profile-display" *ngIf="userProfile && !isLoadingProfile">
            <h4>Profile Information</h4>
            <div class="profile-card">
              <div class="profile-avatar">
                <img [src]="userProfile.avatar" [alt]="userProfile.name" />
              </div>
              <div class="profile-details">
                <div class="profile-item">
                  <strong>Name:</strong> {{ userProfile.name }}
                </div>
                <div class="profile-item">
                  <strong>Email:</strong> {{ userProfile.email }}
                </div>
                <div class="profile-item">
                  <strong>Role:</strong> {{ userProfile.role }}
                </div>
                <div class="profile-item">
                  <strong>Department:</strong> {{ userProfile.department }}
                </div>
                <div class="profile-item">
                  <strong>Join Date:</strong> {{ userProfile.joinDate | date:'longDate' }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- API Response Verification -->
        <div class="api-info">
          <h3>API Response Verification</h3>
          <p>This section demonstrates proper API response handling with:</p>
          <ul>
            <li>✅ Loading states during API calls</li>
            <li>✅ Error handling for failed requests</li>
            <li>✅ Success state with data display</li>
            <li>✅ Response structure validation</li>
            <li>✅ Console logging for debugging</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px 0;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .stat-card {
      background: white;
      border: 2px solid #f0f0f0;
      border-radius: 10px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 15px;
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      border-color: #667eea;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .stat-icon {
      font-size: 2em;
    }

    .stat-content h3 {
      color: #333;
      margin: 0;
      font-size: 1.5em;
    }

    .stat-content p {
      color: #666;
      margin: 5px 0 0 0;
      font-size: 14px;
    }

    .profile-section {
      margin-bottom: 40px;
      padding: 30px;
      background: #f8f9fa;
      border-radius: 10px;
      border-left: 4px solid #667eea;
    }

    .profile-section h3 {
      color: #667eea;
      margin-bottom: 15px;
    }

    .profile-btn {
      margin: 20px 0;
      font-size: 16px;
      padding: 15px 30px;
    }

    .profile-display {
      margin-top: 30px;
    }

    .profile-display h4 {
      color: #333;
      margin-bottom: 20px;
    }

    .profile-card {
      display: flex;
      gap: 30px;
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .profile-avatar img {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      object-fit: cover;
    }

    .profile-details {
      flex: 1;
    }

    .profile-item {
      margin-bottom: 15px;
      padding: 10px 0;
      border-bottom: 1px solid #eee;
    }

    .profile-item:last-child {
      border-bottom: none;
    }

    .profile-item strong {
      color: #667eea;
      display: inline-block;
      width: 100px;
    }

    .api-info {
      background: #e8f4fd;
      padding: 30px;
      border-radius: 10px;
      border-left: 4px solid #17a2b8;
    }

    .api-info h3 {
      color: #17a2b8;
      margin-bottom: 15px;
    }

    .api-info ul {
      margin-top: 15px;
      padding-left: 20px;
    }

    .api-info li {
      margin-bottom: 8px;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .profile-card {
        flex-direction: column;
        text-align: center;
      }
      
      .profile-item strong {
        width: auto;
        margin-right: 10px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  // Dashboard data
  dashboardData: any = null;
  
  // Profile data
  userProfile: UserProfile | null = null;
  isLoadingProfile = false;
  profileError = '';

  // Current user
  currentUser: User | null = null;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {
    console.log('DashboardComponent initialized');
  }

  ngOnInit(): void {
    // Get current user
    this.currentUser = this.authService.getCurrentUser();
    console.log('Current user in dashboard:', this.currentUser);
    
    // Load dashboard data
    this.loadDashboardData();
  }

  /**
   * Load dashboard statistics
   */
  loadDashboardData(): void {
    console.log('Loading dashboard data');
    
    this.apiService.getDashboardData().subscribe({
      next: (response: ApiResponse<any>) => {
        if (response.success && response.data) {
          this.dashboardData = response.data;
          console.log('Dashboard data loaded:', this.dashboardData);
        } else {
          console.error('Failed to load dashboard data:', response.error);
        }
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
      }
    });
  }

  /**
   * Get user profile data from API
   * This demonstrates the "Get Profile" button functionality
   */
  getUserProfile(): void {
    if (!this.currentUser) {
      this.profileError = 'No user information available';
      console.error('No current user found');
      return;
    }

    console.log('Fetching profile for user ID:', this.currentUser.id);
    
    // Reset state
    this.userProfile = null;
    this.profileError = '';
    this.isLoadingProfile = true;

    // Call API service
    this.apiService.getUserProfile(this.currentUser.id).subscribe({
      next: (response: ApiResponse<UserProfile>) => {
        this.isLoadingProfile = false;
        
        if (response.success && response.data) {
          this.userProfile = response.data;
          console.log('Profile data received:', this.userProfile);
        } else {
          this.profileError = response.error || 'Failed to load profile data';
          console.error('Profile loading failed:', response.error);
        }
      },
      error: (error) => {
        this.isLoadingProfile = false;
        this.profileError = 'An error occurred while fetching profile data';
        console.error('Profile API error:', error);
      }
    });
  }
} 