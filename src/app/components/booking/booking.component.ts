import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <!-- Booking Hero Section -->
    <section class="section pt-5 mt-5 bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center">
            <h1 class="display-4 fw-bold text-primary-custom mb-4" data-aos="fade-up">Book an Appointment</h1>
            <p class="lead mb-5" data-aos="fade-up" data-aos-delay="100">
              Schedule your visit with our expert medical team. We're here to provide you with exceptional healthcare.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Booking Form Section -->
    <section class="section">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="card shadow-lg border-0" data-aos="fade-up">
              <div class="card-body p-5">
                <div class="text-center mb-4">
                  <i class="bi bi-calendar-check fs-1 text-primary-custom mb-3"></i>
                  <h3 class="card-title">Schedule Your Appointment</h3>
                  <p class="text-muted">Fill out the form below and we'll confirm your appointment within 24 hours.</p>
                </div>

                <form [formGroup]="bookingForm" (ngSubmit)="onSubmit()" novalidate>
                  <div class="row">
                    <!-- Personal Information -->
                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="firstName" class="form-label">First Name *</label>
                        <input 
                          type="text" 
                          class="form-control"
                          id="firstName"
                          formControlName="firstName"
                          [class.is-invalid]="isFieldInvalid('firstName')"
                        >
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('firstName')">
                          First name is required.
                        </div>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="lastName" class="form-label">Last Name *</label>
                        <input 
                          type="text" 
                          class="form-control"
                          id="lastName"
                          formControlName="lastName"
                          [class.is-invalid]="isFieldInvalid('lastName')"
                        >
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('lastName')">
                          Last name is required.
                        </div>
                      </div>
                    </div>

                    <!-- Contact Information -->
                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="email" class="form-label">Email Address *</label>
                        <input 
                          type="email" 
                          class="form-control"
                          id="email"
                          formControlName="email"
                          [class.is-invalid]="isFieldInvalid('email')"
                        >
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('email')">
                          <span *ngIf="bookingForm.get('email')?.errors?.['required']">Email is required.</span>
                          <span *ngIf="bookingForm.get('email')?.errors?.['email']">Please enter a valid email address.</span>
                        </div>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="phone" class="form-label">Phone Number *</label>
                        <input 
                          type="tel" 
                          class="form-control"
                          id="phone"
                          formControlName="phone"
                          [class.is-invalid]="isFieldInvalid('phone')"
                          placeholder="(555) 123-4567"
                        >
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('phone')">
                          <span *ngIf="bookingForm.get('phone')?.errors?.['required']">Phone number is required.</span>
                          <span *ngIf="bookingForm.get('phone')?.errors?.['pattern']">Please enter a valid phone number.</span>
                        </div>
                      </div>
                    </div>

                    <!-- Date of Birth -->
                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="dateOfBirth" class="form-label">Date of Birth *</label>
                        <input 
                          type="date" 
                          class="form-control"
                          id="dateOfBirth"
                          formControlName="dateOfBirth"
                          [class.is-invalid]="isFieldInvalid('dateOfBirth')"
                        >
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('dateOfBirth')">
                          Date of birth is required.
                        </div>
                      </div>
                    </div>

                    <!-- Gender -->
                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="gender" class="form-label">Gender *</label>
                        <select 
                          class="form-control"
                          id="gender"
                          formControlName="gender"
                          [class.is-invalid]="isFieldInvalid('gender')"
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('gender')">
                          Please select your gender.
                        </div>
                      </div>
                    </div>

                    <!-- Appointment Details -->
                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="department" class="form-label">Department *</label>
                        <select 
                          class="form-control"
                          id="department"
                          formControlName="department"
                          [class.is-invalid]="isFieldInvalid('department')"
                        >
                          <option value="">Select Department</option>
                          <option value="cardiology">Cardiology</option>
                          <option value="neurology">Neurology</option>
                          <option value="pediatrics">Pediatrics</option>
                          <option value="orthopedics">Orthopedics</option>
                          <option value="oncology">Oncology</option>
                          <option value="emergency">Emergency</option>
                          <option value="radiology">Radiology</option>
                          <option value="surgery">Surgery</option>
                          <option value="general">General Medicine</option>
                        </select>
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('department')">
                          Please select a department.
                        </div>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="doctor" class="form-label">Preferred Doctor</label>
                        <select 
                          class="form-control"
                          id="doctor"
                          formControlName="doctor"
                        >
                          <option value="">Any Available Doctor</option>
                          <option value="dr-johnson">Dr. Sarah Johnson (Cardiology)</option>
                          <option value="dr-chen">Dr. Michael Chen (Surgery)</option>
                          <option value="dr-rodriguez">Dr. Emily Rodriguez (Pediatrics)</option>
                          <option value="dr-wilson">Dr. David Wilson (Neurology)</option>
                          <option value="dr-brown">Dr. Lisa Brown (Oncology)</option>
                        </select>
                      </div>
                    </div>

                    <!-- Date and Time -->
                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="appointmentDate" class="form-label">Preferred Date *</label>
                        <input 
                          type="date" 
                          class="form-control"
                          id="appointmentDate"
                          formControlName="appointmentDate"
                          [class.is-invalid]="isFieldInvalid('appointmentDate')"
                          [min]="minDate"
                        >
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('appointmentDate')">
                          Please select an appointment date.
                        </div>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="appointmentTime" class="form-label">Preferred Time *</label>
                        <select 
                          class="form-control"
                          id="appointmentTime"
                          formControlName="appointmentTime"
                          [class.is-invalid]="isFieldInvalid('appointmentTime')"
                        >
                          <option value="">Select Time</option>
                          <option value="09:00">9:00 AM</option>
                          <option value="09:30">9:30 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="10:30">10:30 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="11:30">11:30 AM</option>
                          <option value="14:00">2:00 PM</option>
                          <option value="14:30">2:30 PM</option>
                          <option value="15:00">3:00 PM</option>
                          <option value="15:30">3:30 PM</option>
                          <option value="16:00">4:00 PM</option>
                          <option value="16:30">4:30 PM</option>
                        </select>
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('appointmentTime')">
                          Please select an appointment time.
                        </div>
                      </div>
                    </div>

                    <!-- Reason for Visit -->
                    <div class="col-12">
                      <div class="form-group">
                        <label for="reason" class="form-label">Reason for Visit</label>
                        <textarea 
                          class="form-control"
                          id="reason"
                          formControlName="reason"
                          rows="4"
                          placeholder="Please describe your symptoms or reason for the appointment..."
                        ></textarea>
                      </div>
                    </div>

                    <!-- Insurance Information -->
                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="insurance" class="form-label">Insurance Provider</label>
                        <select 
                          class="form-control"
                          id="insurance"
                          formControlName="insurance"
                        >
                          <option value="">Select Insurance Provider</option>
                          <option value="aetna">Aetna</option>
                          <option value="blue-cross">Blue Cross Blue Shield</option>
                          <option value="cigna">Cigna</option>
                          <option value="humana">Humana</option>
                          <option value="united">United Healthcare</option>
                          <option value="medicare">Medicare</option>
                          <option value="medicaid">Medicaid</option>
                          <option value="self-pay">Self Pay</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="policyNumber" class="form-label">Policy Number</label>
                        <input 
                          type="text" 
                          class="form-control"
                          id="policyNumber"
                          formControlName="policyNumber"
                          placeholder="Enter your insurance policy number"
                        >
                      </div>
                    </div>

                    <!-- Emergency Contact -->
                    <div class="col-12">
                      <h5 class="mt-4 mb-3 text-primary-custom">Emergency Contact</h5>
                    </div>

                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="emergencyContactName" class="form-label">Emergency Contact Name</label>
                        <input 
                          type="text" 
                          class="form-control"
                          id="emergencyContactName"
                          formControlName="emergencyContactName"
                          placeholder="Full name"
                        >
                      </div>
                    </div>

                    <div class="col-md-6">
                      <div class="form-group">
                        <label for="emergencyContactPhone" class="form-label">Emergency Contact Phone</label>
                        <input 
                          type="tel" 
                          class="form-control"
                          id="emergencyContactPhone"
                          formControlName="emergencyContactPhone"
                          placeholder="(555) 123-4567"
                        >
                      </div>
                    </div>

                    <!-- Additional Notes -->
                    <div class="col-12">
                      <div class="form-group">
                        <label for="additionalNotes" class="form-label">Additional Notes</label>
                        <textarea 
                          class="form-control"
                          id="additionalNotes"
                          formControlName="additionalNotes"
                          rows="3"
                          placeholder="Any additional information, allergies, or special requirements..."
                        ></textarea>
                      </div>
                    </div>

                    <!-- Submit Button -->
                    <div class="col-12">
                      <div class="d-grid mt-4">
                        <button 
                          type="submit" 
                          class="btn btn-primary btn-lg"
                          [disabled]="isSubmitting"
                        >
                          <span *ngIf="isSubmitting" class="loading me-2"></span>
                          <i *ngIf="!isSubmitting" class="bi bi-calendar-check me-2"></i>
                          {{ isSubmitting ? 'Booking Appointment...' : 'Book Appointment' }}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Modal -->
    <div class="modal fade" id="successModal" tabindex="-1" aria-labelledby="successModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title" id="successModalLabel">
              <i class="bi bi-check-circle me-2"></i>Appointment Booked Successfully!
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body text-center">
            <i class="bi bi-calendar-check fs-1 text-success mb-3"></i>
            <h4>Thank you for choosing HealthBridge!</h4>
            <p class="mb-3">
              Your appointment request has been submitted successfully. Our team will contact you within 24 hours to confirm your appointment details.
            </p>
            <div class="alert alert-info">
              <strong>Confirmation Details:</strong><br>
              Reference Number: <span class="fw-bold">{{ confirmationNumber }}</span><br>
              Please keep this number for your records.
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-success" data-bs-dismiss="modal">Close</button>
            <a routerLink="/" class="btn btn-primary">Return to Home</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Information Section -->
    <section class="section bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="info-card text-center h-100">
              <i class="bi bi-clock fs-1 text-primary-custom mb-3"></i>
              <h4>Office Hours</h4>
              <p class="text-muted mb-0">
                Monday - Friday: 8:00 AM - 6:00 PM<br>
                Saturday: 9:00 AM - 4:00 PM<br>
                Sunday: Emergency Only
              </p>
            </div>
          </div>
          
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="info-card text-center h-100">
              <i class="bi bi-telephone fs-1 text-primary-custom mb-3"></i>
              <h4>Contact Information</h4>
              <p class="text-muted mb-0">
                Phone: (555) 123-4567<br>
                Emergency: (555) 911-1111<br>
                Email: appointments&#64;healthbridge.com
              </p>
            </div>
          </div>
          
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div class="info-card text-center h-100">
              <i class="bi bi-shield-check fs-1 text-primary-custom mb-3"></i>
              <h4>Insurance Accepted</h4>
              <p class="text-muted mb-0">
                Most major insurance plans accepted<br>
                Self-pay options available<br>
                Financial assistance programs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .info-card {
      background: white;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: var(--shadow);
      transition: all 0.3s ease;
    }

    .info-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-hover);
    }

    .form-control:focus {
      border-color: var(--primary-color);
      box-shadow: 0 0 0 0.2rem rgba(44, 90, 160, 0.25);
    }

    .is-invalid {
      border-color: #dc3545;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .card-body {
        padding: 2rem !important;
      }
    }
  `]
})
export class BookingComponent implements OnInit {
  bookingForm!: FormGroup;
  isSubmitting = false;
  confirmationNumber = '';
  minDate = '';

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.initializeForm();
    this.setMinDate();
  }

  private initializeForm() {
    this.bookingForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\+]?[1-9][\d]{0,15}$/)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      department: ['', Validators.required],
      doctor: [''],
      appointmentDate: ['', Validators.required],
      appointmentTime: ['', Validators.required],
      reason: [''],
      insurance: [''],
      policyNumber: [''],
      emergencyContactName: [''],
      emergencyContactPhone: [''],
      additionalNotes: ['']
    });
  }

  private setMinDate() {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.bookingForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      this.isSubmitting = true;
      
      // Generate confirmation number
      this.confirmationNumber = 'HB' + Math.random().toString(36).substr(2, 9).toUpperCase();
      
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        this.showSuccessModal();
        this.bookingForm.reset();
      }, 2000);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.bookingForm.controls).forEach(key => {
        const control = this.bookingForm.get(key);
        if (control) {
          control.markAsTouched();
        }
      });
    }
  }

  private showSuccessModal() {
    // Using Bootstrap 5 native API
    setTimeout(() => {
      const modalElement = document.getElementById('successModal');
      if (modalElement && typeof (window as any).bootstrap !== 'undefined') {
        new (window as any).bootstrap.Modal(modalElement).show();
      }
    }, 100);
  }
}