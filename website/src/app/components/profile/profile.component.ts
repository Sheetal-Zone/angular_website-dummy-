import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../services/auth.service';
import { ApiService, UserProfile, ApiResponse } from '../../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-container">
      <div class="card">
        <h1 class="page-title">User Profile</h1>
        
        <!-- Current User Info -->
        <div class="current-user-section" *ngIf="currentUser">
          <h3>Current Session</h3>
          <div class="profile-card">
            <div class="profile-item">
              <strong>Name:</strong> {{ currentUser.name }}
            </div>
            <div class="profile-item">
              <strong>Email:</strong> {{ currentUser.email }}
            </div>
            <div class="profile-item">
              <strong>Role:</strong> {{ currentUser.role }}
            </div>
            <div class="profile-item">
              <strong>User ID:</strong> {{ currentUser.id }}
            </div>
          </div>
        </div>

        <!-- Detailed Profile Section -->
        <div class="detailed-profile-section">
          <h3>Detailed Profile Information</h3>
          <p>Click the button below to load detailed profile information from the API.</p>
          
          <button 
            class="btn profile-btn" 
            (click)="loadDetailedProfile()"
            [disabled]="isLoading"
          >
            {{ isLoading ? 'Loading...' : 'Load Detailed Profile' }}
          </button>

          <!-- Loading State -->
          <div class="loading" *ngIf="isLoading">
            <p>Loading detailed profile information...</p>
          </div>

          <!-- Error Message -->
          <div class="error" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>

          <!-- Detailed Profile Display -->
          <div class="detailed-profile" *ngIf="detailedProfile && !isLoading">
            <h4>Detailed Profile</h4>
            <div class="profile-card detailed">
              <div class="profile-avatar">
                <img [src]="detailedProfile.avatar" [alt]="detailedProfile.name" />
              </div>
              <div class="profile-details">
                <div class="profile-item">
                  <strong>Name:</strong> {{ detailedProfile.name }}
                </div>
                <div class="profile-item">
                  <strong>Email:</strong> {{ detailedProfile.email }}
                </div>
                <div class="profile-item">
                  <strong>Role:</strong> {{ detailedProfile.role }}
                </div>
                <div class="profile-item">
                  <strong>Department:</strong> {{ detailedProfile.department }}
                </div>
                <div class="profile-item">
                  <strong>Join Date:</strong> {{ detailedProfile.joinDate | date:'longDate' }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Profile Actions -->
        <div class="profile-actions">
          <h3>Profile Actions</h3>
          <div class="action-buttons">
            <button class="btn" (click)="refreshProfile()">
              🔄 Refresh Profile
            </button>
            <button class="btn" (click)="exportProfile()">
              📄 Export Profile
            </button>
            <button class="btn" (click)="printProfile()">
              🖨️ Print Profile
            </button>
          </div>
        </div>

        <!-- Profile Statistics -->
        <div class="profile-stats" *ngIf="detailedProfile">
          <h3>Profile Statistics</h3>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-number">{{ getDaysSinceJoin() }}</div>
              <div class="stat-label">Days Since Join</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">{{ getProfileCompleteness() }}%</div>
              <div class="stat-label">Profile Complete</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">{{ getRoleLevel() }}</div>
              <div class="stat-label">Role Level</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
      padding: 20px 0;
    }

    .current-user-section {
      margin-bottom: 40px;
    }

    .current-user-section h3 {
      color: #333;
      margin-bottom: 20px;
    }

    .detailed-profile-section {
      margin-bottom: 40px;
      padding: 30px;
      background: #f8f9fa;
      border-radius: 10px;
      border-left: 4px solid #667eea;
    }

    .detailed-profile-section h3 {
      color: #667eea;
      margin-bottom: 15px;
    }

    .profile-btn {
      margin: 20px 0;
      font-size: 16px;
      padding: 15px 30px;
    }

    .detailed-profile {
      margin-top: 30px;
    }

    .detailed-profile h4 {
      color: #333;
      margin-bottom: 20px;
    }

    .profile-card.detailed {
      display: flex;
      gap: 30px;
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .profile-avatar img {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid #667eea;
    }

    .profile-actions {
      margin-bottom: 40px;
    }

    .profile-actions h3 {
      color: #333;
      margin-bottom: 20px;
    }

    .action-buttons {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }

    .action-buttons .btn {
      flex: 1;
      min-width: 150px;
    }

    .profile-stats {
      background: #e8f4fd;
      padding: 30px;
      border-radius: 10px;
      border-left: 4px solid #17a2b8;
    }

    .profile-stats h3 {
      color: #17a2b8;
      margin-bottom: 20px;
      text-align: center;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
    }

    .stat-item {
      text-align: center;
      padding: 20px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .stat-number {
      font-size: 2em;
      font-weight: bold;
      color: #667eea;
      margin-bottom: 5px;
    }

    .stat-label {
      color: #666;
      font-size: 14px;
    }

    @media (max-width: 768px) {
      .profile-card.detailed {
        flex-direction: column;
        text-align: center;
      }
      
      .action-buttons {
        flex-direction: column;
      }
      
      .action-buttons .btn {
        min-width: auto;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  // Current user from auth service
  currentUser: User | null = null;
  
  // Detailed profile from API
  detailedProfile: UserProfile | null = null;
  
  // Component state
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private apiService: ApiService
  ) {
    console.log('ProfileComponent initialized');
  }

  ngOnInit(): void {
    // Get current user
    this.currentUser = this.authService.getCurrentUser();
    console.log('Current user in profile:', this.currentUser);
    
    // Auto-load detailed profile
    this.loadDetailedProfile();
  }

  /**
   * Load detailed profile information from API
   */
  loadDetailedProfile(): void {
    if (!this.currentUser) {
      this.errorMessage = 'No user information available';
      console.error('No current user found');
      return;
    }

    console.log('Loading detailed profile for user ID:', this.currentUser.id);
    
    // Reset state
    this.detailedProfile = null;
    this.errorMessage = '';
    this.isLoading = true;

    // Call API service
    this.apiService.getUserProfile(this.currentUser.id).subscribe({
      next: (response: ApiResponse<UserProfile>) => {
        this.isLoading = false;
        
        if (response.success && response.data) {
          this.detailedProfile = response.data;
          console.log('Detailed profile loaded:', this.detailedProfile);
        } else {
          this.errorMessage = response.error || 'Failed to load detailed profile';
          console.error('Profile loading failed:', response.error);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'An error occurred while loading profile data';
        console.error('Profile API error:', error);
      }
    });
  }

  /**
   * Refresh profile data
   */
  refreshProfile(): void {
    console.log('Refreshing profile data');
    this.loadDetailedProfile();
  }

  /**
   * Export profile data (mock functionality)
   */
  exportProfile(): void {
    console.log('Exporting profile data');
    if (this.detailedProfile) {
      const profileData = JSON.stringify(this.detailedProfile, null, 2);
      const blob = new Blob([profileData], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `profile-${this.detailedProfile.name}.json`;
      a.click();
      window.URL.revokeObjectURL(url);
    }
  }

  /**
   * Print profile (mock functionality)
   */
  printProfile(): void {
    console.log('Printing profile');
    window.print();
  }

  /**
   * Calculate days since user joined
   */
  getDaysSinceJoin(): number {
    if (!this.detailedProfile) return 0;
    
    const joinDate = new Date(this.detailedProfile.joinDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - joinDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  }

  /**
   * Calculate profile completeness percentage
   */
  getProfileCompleteness(): number {
    if (!this.detailedProfile) return 0;
    
    const fields = [
      this.detailedProfile.name,
      this.detailedProfile.email,
      this.detailedProfile.role,
      this.detailedProfile.department,
      this.detailedProfile.joinDate,
      this.detailedProfile.avatar
    ];
    
    const filledFields = fields.filter(field => field && field.trim() !== '').length;
    return Math.round((filledFields / fields.length) * 100);
  }

  /**
   * Get role level based on role
   */
  getRoleLevel(): string {
    if (!this.detailedProfile) return 'N/A';
    
    const role = this.detailedProfile.role.toLowerCase();
    if (role.includes('admin')) return 'Admin';
    if (role.includes('manager')) return 'Manager';
    if (role.includes('developer')) return 'Developer';
    if (role.includes('user')) return 'User';
    
    return 'Standard';
  }
} 