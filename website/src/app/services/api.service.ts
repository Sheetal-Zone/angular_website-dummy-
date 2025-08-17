import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

// Interface for API response structure
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Interface for user profile data
export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  joinDate: string;
  avatar: string;
}

// Interface for feedback form data
export interface FeedbackData {
  name: string;
  email: string;
  subject: string;
  message: string;
  rating: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Mock API base URL - in real app this would be your actual API endpoint
  private readonly baseUrl = 'https://api.example.com';
  
  // Mock data for demonstration
  private readonly mockUserProfiles: UserProfile[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'user@example.com',
      role: 'Software Developer',
      department: 'Engineering',
      joinDate: '2023-01-15',
      avatar: 'https://via.placeholder.com/150/667eea/ffffff?text=JD'
    },
    {
      id: 2,
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'System Administrator',
      department: 'IT',
      joinDate: '2022-06-10',
      avatar: 'https://via.placeholder.com/150/764ba2/ffffff?text=AU'
    }
  ];

  constructor(private http: HttpClient) {
    console.log('ApiService initialized');
  }

  /**
   * Get HTTP headers with authentication token
   * @returns HttpHeaders object
   */
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  /**
   * Handle HTTP errors
   * @param error HttpErrorResponse
   * @returns Observable that throws error
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('API Error:', error);
    
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Server Error: ${error.status} - ${error.message}`;
    }
    
    return throwError(() => new Error(errorMessage));
  }

  /**
   * Get user profile data
   * @param userId User ID
   * @returns Observable with user profile data
   */
  getUserProfile(userId: number): Observable<ApiResponse<UserProfile>> {
    console.log('Fetching user profile for ID:', userId);
    
    // Simulate API call with delay
    return new Observable(observer => {
      setTimeout(() => {
        const user = this.mockUserProfiles.find(u => u.id === userId);
        
        if (user) {
          const response: ApiResponse<UserProfile> = {
            success: true,
            data: user,
            message: 'Profile retrieved successfully'
          };
          console.log('Profile data retrieved:', user);
          observer.next(response);
        } else {
          const response: ApiResponse<UserProfile> = {
            success: false,
            error: 'User not found'
          };
          console.log('Profile not found for ID:', userId);
          observer.next(response);
        }
        observer.complete();
      }, 1000);
    });
  }

  /**
   * Submit feedback form data
   * @param feedbackData Feedback form data
   * @returns Observable with submission result
   */
  submitFeedback(feedbackData: FeedbackData): Observable<ApiResponse<any>> {
    console.log('Submitting feedback:', feedbackData);
    
    // Simulate API call with delay
    return new Observable(observer => {
      setTimeout(() => {
        // Simulate validation
        if (!feedbackData.name || !feedbackData.email || !feedbackData.message) {
          const response: ApiResponse<any> = {
            success: false,
            error: 'Please fill in all required fields'
          };
          console.log('Feedback submission failed: Missing required fields');
          observer.next(response);
        } else {
          const response: ApiResponse<any> = {
            success: true,
            data: { id: Date.now(), ...feedbackData },
            message: 'Feedback submitted successfully'
          };
          console.log('Feedback submitted successfully:', response.data);
          observer.next(response);
        }
        observer.complete();
      }, 1500);
    });
  }

  /**
   * Get dashboard data
   * @returns Observable with dashboard statistics
   */
  getDashboardData(): Observable<ApiResponse<any>> {
    console.log('Fetching dashboard data');
    
    // Simulate API call with delay
    return new Observable(observer => {
      setTimeout(() => {
        const dashboardData = {
          totalUsers: 1250,
          activeUsers: 892,
          totalProjects: 45,
          completedProjects: 32,
          revenue: 1250000,
          growthRate: 15.5
        };
        
        const response: ApiResponse<any> = {
          success: true,
          data: dashboardData,
          message: 'Dashboard data retrieved successfully'
        };
        
        console.log('Dashboard data retrieved:', dashboardData);
        observer.next(response);
        observer.complete();
      }, 800);
    });
  }

  /**
   * Make a real HTTP GET request (for demonstration)
   * @param endpoint API endpoint
   * @returns Observable with response data
   */
  get<T>(endpoint: string): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    console.log('Making GET request to:', url);
    
    return this.http.get<ApiResponse<T>>(url, { headers: this.getHeaders() })
      .pipe(
        map(response => {
          console.log('GET response received:', response);
          return response;
        }),
        catchError(this.handleError)
      );
  }

  /**
   * Make a real HTTP POST request (for demonstration)
   * @param endpoint API endpoint
   * @param data Request body data
   * @returns Observable with response data
   */
  post<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    console.log('Making POST request to:', url, 'with data:', data);
    
    return this.http.post<ApiResponse<T>>(url, data, { headers: this.getHeaders() })
      .pipe(
        map(response => {
          console.log('POST response received:', response);
          return response;
        }),
        catchError(this.handleError)
      );
  }
} 