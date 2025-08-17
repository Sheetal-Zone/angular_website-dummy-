import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, FeedbackData, ApiResponse } from '../../services/api.service';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="feedback-container">
      <div class="card">
        <h1 class="page-title">Feedback Form</h1>
        
        <!-- Form Description -->
        <div class="form-description">
          <p>We value your feedback! Please fill out the form below to help us improve our services.</p>
        </div>

        <!-- Feedback Form -->
        <form (ngSubmit)="onSubmit()" #feedbackForm="ngForm" class="feedback-form">
          <div class="form-group">
            <label for="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              data-cy="feedback-name-input"
              [(ngModel)]="feedbackData.name"
              #name="ngModel"
              required
              minlength="2"
              class="form-control"
              [class.error-input]="name.invalid && name.touched"
              placeholder="Enter your full name"
            />
            <div class="error" *ngIf="name.invalid && name.touched">
              <span *ngIf="name.errors?.['required']">Name is required</span>
              <span *ngIf="name.errors?.['minlength']">Name must be at least 2 characters</span>
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              data-cy="feedback-email-input"
              [(ngModel)]="feedbackData.email"
              #email="ngModel"
              required
              email
              class="form-control"
              [class.error-input]="email.invalid && email.touched"
              placeholder="Enter your email address"
            />
            <div class="error" *ngIf="email.invalid && email.touched">
              <span *ngIf="email.errors?.['required']">Email is required</span>
              <span *ngIf="email.errors?.['email']">Please enter a valid email</span>
            </div>
          </div>

          <div class="form-group">
            <label for="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              data-cy="feedback-subject-input"
              [(ngModel)]="feedbackData.subject"
              #subject="ngModel"
              required
              minlength="5"
              class="form-control"
              [class.error-input]="subject.invalid && subject.touched"
              placeholder="Brief description of your feedback"
            />
            <div class="error" *ngIf="subject.invalid && subject.touched">
              <span *ngIf="subject.errors?.['required']">Subject is required</span>
              <span *ngIf="subject.errors?.['minlength']">Subject must be at least 5 characters</span>
            </div>
          </div>

          <div class="form-group">
            <label for="message">Message *</label>
            <textarea
              id="message"
              name="message"
              data-cy="feedback-message-input"
              [(ngModel)]="feedbackData.message"
              #message="ngModel"
              required
              minlength="10"
              rows="5"
              class="form-control"
              [class.error-input]="message.invalid && message.touched"
              placeholder="Please provide detailed feedback..."
            ></textarea>
            <div class="error" *ngIf="message.invalid && message.touched">
              <span *ngIf="message.errors?.['required']">Message is required</span>
              <span *ngIf="message.errors?.['minlength']">Message must be at least 10 characters</span>
            </div>
          </div>

          <div class="form-group">
            <label for="rating">Rating *</label>
            <div class="rating-container">
              <div 
                class="star" 
                *ngFor="let star of [1,2,3,4,5]; let i = index"
                [class.active]="feedbackData.rating >= star"
                (click)="setRating(star)"
              >
                ⭐
              </div>
            </div>
            <div class="error" *ngIf="feedbackData.rating === 0 && formSubmitted">
              Please select a rating
            </div>
          </div>

          <!-- Loading State -->
          <div class="loading" *ngIf="isSubmitting">
            <p>Submitting your feedback...</p>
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
            class="btn submit-btn"
            data-cy="feedback-submit-button"
            [disabled]="feedbackForm.invalid || isSubmitting || feedbackData.rating === 0 || !feedbackData.name || !feedbackData.email || !feedbackData.subject || !feedbackData.message"
          >
            {{ isSubmitting ? 'Submitting...' : 'Submit Feedback' }}
          </button>
        </form>

        <!-- Form Validation Info -->
        <div class="validation-info">
          <h3>Form Validation Features</h3>
          <ul>
            <li>✅ Real-time validation with visual feedback</li>
            <li>✅ Required field validation</li>
            <li>✅ Email format validation</li>
            <li>✅ Minimum length requirements</li>
            <li>✅ Star rating selection</li>
            <li>✅ Form submission with API integration</li>
            <li>✅ Loading states and error handling</li>
          </ul>
        </div>

        <!-- Recent Submissions -->
        <div class="recent-submissions" *ngIf="submittedFeedback.length > 0">
          <h3>Recent Submissions</h3>
          <div class="submission-list">
            <div class="submission-item" *ngFor="let feedback of submittedFeedback">
              <div class="submission-header">
                <strong>{{ feedback.name }}</strong>
                <span class="rating">{{ '⭐'.repeat(feedback.rating) }}</span>
              </div>
              <div class="submission-subject">{{ feedback.subject }}</div>
              <div class="submission-message">{{ feedback.message }}</div>
              <div class="submission-date">{{ feedback.submittedAt | date:'medium' }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feedback-container {
      padding: 20px 0;
    }

    .form-description {
      text-align: center;
      margin-bottom: 30px;
      color: #666;
    }

    .feedback-form {
      max-width: 600px;
      margin: 0 auto 40px;
    }

    .rating-container {
      display: flex;
      gap: 10px;
      margin-top: 10px;
    }

    .star {
      font-size: 2em;
      cursor: pointer;
      transition: all 0.3s ease;
      opacity: 0.3;
    }

    .star:hover,
    .star.active {
      opacity: 1;
      transform: scale(1.1);
    }

    .submit-btn {
      width: 100%;
      margin-top: 20px;
      font-size: 16px;
      padding: 15px;
    }

    .validation-info {
      background: #e8f4fd;
      padding: 30px;
      border-radius: 10px;
      border-left: 4px solid #17a2b8;
      margin-bottom: 40px;
    }

    .validation-info h3 {
      color: #17a2b8;
      margin-bottom: 15px;
    }

    .validation-info ul {
      margin: 0;
      padding-left: 20px;
    }

    .validation-info li {
      margin-bottom: 8px;
      line-height: 1.6;
    }

    .recent-submissions {
      background: #f8f9fa;
      padding: 30px;
      border-radius: 10px;
      border-left: 4px solid #28a745;
    }

    .recent-submissions h3 {
      color: #28a745;
      margin-bottom: 20px;
    }

    .submission-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .submission-item {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .submission-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .rating {
      font-size: 14px;
    }

    .submission-subject {
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }

    .submission-message {
      color: #666;
      margin-bottom: 10px;
      line-height: 1.5;
    }

    .submission-date {
      font-size: 12px;
      color: #999;
    }

    textarea.form-control {
      resize: vertical;
      min-height: 120px;
    }

    @media (max-width: 768px) {
      .feedback-form {
        padding: 0 20px;
      }
      
      .rating-container {
        justify-content: center;
      }
    }
  `]
})
export class FeedbackComponent {
  // Form data
  feedbackData: FeedbackData = {
    name: '',
    email: '',
    subject: '',
    message: '',
    rating: 0
  };

  // Component state
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  formSubmitted = false;

  // Store submitted feedback for display
  submittedFeedback: Array<FeedbackData & { submittedAt: Date }> = [];

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {
    console.log('FeedbackComponent initialized');
    
    // Pre-fill with current user data if available
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.feedbackData.name = currentUser.name;
      this.feedbackData.email = currentUser.email;
    }
  }

  /**
   * Set rating value
   * @param rating Rating value (1-5)
   */
  setRating(rating: number): void {
    console.log('Setting rating to:', rating);
    this.feedbackData.rating = rating;
    this.formSubmitted = false; // Reset form submission state
  }

  /**
   * Handle form submission
   * Validates form and submits feedback to API
   */
  async onSubmit(): Promise<void> {
    console.log('Feedback form submitted');
    
    // Mark form as submitted for validation
    this.formSubmitted = true;
    
    // Reset messages
    this.errorMessage = '';
    this.successMessage = '';
    
    // Validate rating
    if (this.feedbackData.rating === 0) {
      this.errorMessage = 'Please select a rating';
      console.log('Form validation failed: No rating selected');
      return;
    }

    // Validate form
    if (!this.feedbackData.name || !this.feedbackData.email || 
        !this.feedbackData.subject || !this.feedbackData.message) {
      this.errorMessage = 'Please fill in all required fields';
      console.log('Form validation failed: Missing required fields');
      return;
    }

    // Set loading state
    this.isSubmitting = true;
    console.log('Submitting feedback:', this.feedbackData);

    try {
      // Submit feedback to API
      this.apiService.submitFeedback(this.feedbackData).subscribe({
        next: (response: ApiResponse<any>) => {
          this.isSubmitting = false;
          
          if (response.success) {
            this.successMessage = 'Thank you! Your feedback has been submitted successfully.';
            console.log('Feedback submitted successfully:', response.data);
            
            // Add to recent submissions
            this.submittedFeedback.unshift({
              ...this.feedbackData,
              submittedAt: new Date()
            });
            
            // Reset form
            this.resetForm();
          } else {
            this.errorMessage = response.error || 'Failed to submit feedback. Please try again.';
            console.error('Feedback submission failed:', response.error);
          }
        },
        error: (error) => {
          this.isSubmitting = false;
          this.errorMessage = 'An error occurred while submitting feedback. Please try again.';
          console.error('Feedback submission error:', error);
        }
      });
    } catch (error) {
      this.isSubmitting = false;
      this.errorMessage = 'An unexpected error occurred. Please try again.';
      console.error('Unexpected error:', error);
    }
  }

  /**
   * Reset form to initial state
   */
  resetForm(): void {
    console.log('Resetting feedback form');
    
    // Reset form data
    this.feedbackData = {
      name: this.authService.getCurrentUser()?.name || '',
      email: this.authService.getCurrentUser()?.email || '',
      subject: '',
      message: '',
      rating: 0
    };
    
    // Reset form state
    this.formSubmitted = false;
    
    // Clear success message after delay
    setTimeout(() => {
      this.successMessage = '';
    }, 5000);
  }

  /**
   * Clear error message when user starts typing
   */
  onInputChange(): void {
    if (this.errorMessage) {
      this.errorMessage = '';
    }
    this.formSubmitted = false;
  }
} 