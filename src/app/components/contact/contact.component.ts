import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <!-- Contact Hero Section -->
    <section class="section pt-5 mt-5 bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center">
            <h1 class="display-4 fw-bold text-primary-custom mb-4" data-aos="fade-up">Contact Us</h1>
            <p class="lead mb-5" data-aos="fade-up" data-aos-delay="100">
              Get in touch with HealthBridge. We're here to answer your questions and provide support whenever you need it.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Information Section -->
    <section class="section">
      <div class="container">
        <div class="row">
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="contact-card text-center h-100">
              <div class="contact-icon">
                <i class="bi bi-geo-alt"></i>
              </div>
              <h4>Visit Us</h4>
              <p class="text-muted">
                123 Healthcare Boulevard<br>
                Medical District<br>
                New York, NY 10001
              </p>
              <a href="https://maps.google.com" target="_blank" class="btn btn-outline-primary">
                <i class="bi bi-map me-2"></i>Get Directions
              </a>
            </div>
          </div>
          
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="contact-card text-center h-100">
              <div class="contact-icon">
                <i class="bi bi-telephone"></i>
              </div>
              <h4>Call Us</h4>
              <p class="text-muted">
                Main: <a href="tel:+15551234567">(555) 123-4567</a><br>
                Emergency: <a href="tel:+15559111111">(555) 911-1111</a><br>
                Appointments: <a href="tel:+15551234568">(555) 123-4568</a>
              </p>
              <a href="tel:+15551234567" class="btn btn-outline-primary">
                <i class="bi bi-telephone me-2"></i>Call Now
              </a>
            </div>
          </div>
          
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div class="contact-card text-center h-100">
              <div class="contact-icon">
                <i class="bi bi-envelope"></i>
              </div>
              <h4>Email Us</h4>
              <p class="text-muted">
                General: <a href="mailto:info&#64;healthbridge.com">info&#64;healthbridge.com</a><br>
                Appointments: <a href="mailto:appointments&#64;healthbridge.com">appointments&#64;healthbridge.com</a><br>
                Support: <a href="mailto:support&#64;healthbridge.com">support&#64;healthbridge.com</a>
              </p>
              <a href="mailto:info@healthbridge.com" class="btn btn-outline-primary">
                <i class="bi bi-envelope me-2"></i>Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form and Map Section -->
    <section class="section bg-light-custom">
      <div class="container">
        <div class="row">
          <!-- Contact Form -->
          <div class="col-lg-6 mb-5" data-aos="fade-right">
            <div class="card shadow-lg border-0">
              <div class="card-body p-4">
                <h3 class="card-title text-primary-custom mb-4">
                  <i class="bi bi-chat-dots me-2"></i>Send us a Message
                </h3>
                
                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate>
                  <div class="row">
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

                    <div class="col-12">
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
                          <span *ngIf="contactForm.get('email')?.errors?.['required']">Email is required.</span>
                          <span *ngIf="contactForm.get('email')?.errors?.['email']">Please enter a valid email address.</span>
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="form-group">
                        <label for="phone" class="form-label">Phone Number</label>
                        <input 
                          type="tel" 
                          class="form-control"
                          id="phone"
                          formControlName="phone"
                          placeholder="(555) 123-4567"
                        >
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="form-group">
                        <label for="subject" class="form-label">Subject *</label>
                        <select 
                          class="form-control"
                          id="subject"
                          formControlName="subject"
                          [class.is-invalid]="isFieldInvalid('subject')"
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="appointment">Appointment Question</option>
                          <option value="billing">Billing Inquiry</option>
                          <option value="insurance">Insurance Question</option>
                          <option value="feedback">Feedback</option>
                          <option value="complaint">Complaint</option>
                          <option value="other">Other</option>
                        </select>
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('subject')">
                          Please select a subject.
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="form-group">
                        <label for="message" class="form-label">Message *</label>
                        <textarea 
                          class="form-control"
                          id="message"
                          formControlName="message"
                          rows="5"
                          [class.is-invalid]="isFieldInvalid('message')"
                          placeholder="Please enter your message here..."
                        ></textarea>
                        <div class="invalid-feedback" *ngIf="isFieldInvalid('message')">
                          Message is required.
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="form-check mb-3">
                        <input 
                          class="form-check-input" 
                          type="checkbox" 
                          id="newsletter"
                          formControlName="newsletter"
                        >
                        <label class="form-check-label" for="newsletter">
                          I would like to receive health tips and updates from HealthBridge
                        </label>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="d-grid">
                        <button 
                          type="submit" 
                          class="btn btn-primary btn-lg"
                          [disabled]="isSubmitting"
                        >
                          <span *ngIf="isSubmitting" class="loading me-2"></span>
                          <i *ngIf="!isSubmitting" class="bi bi-send me-2"></i>
                          {{ isSubmitting ? 'Sending Message...' : 'Send Message' }}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <!-- Map and Additional Info -->
          <div class="col-lg-6 mb-5" data-aos="fade-left">
            <!-- Google Map -->
            <div class="map-container mb-4">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648706837!2d-73.9876824847762!3d40.75889697932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1635959966457!5m2!1sen!2sus"
                width="100%" 
                height="350" 
                style="border:0; border-radius: 15px;" 
                allowfullscreen="" 
                loading="lazy">
              </iframe>
            </div>

            <!-- Office Hours -->
            <div class="card shadow-lg border-0">
              <div class="card-body p-4">
                <h4 class="card-title text-primary-custom mb-3">
                  <i class="bi bi-clock me-2"></i>Office Hours
                </h4>
                
                <div class="office-hours">
                  <div class="d-flex justify-content-between py-2 border-bottom">
                    <span class="fw-semibold">Monday - Friday</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </div>
                  <div class="d-flex justify-content-between py-2 border-bottom">
                    <span class="fw-semibold">Saturday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </div>
                  <div class="d-flex justify-content-between py-2 border-bottom">
                    <span class="fw-semibold">Sunday</span>
                    <span>Emergency Only</span>
                  </div>
                  <div class="d-flex justify-content-between py-2">
                    <span class="fw-semibold">Holidays</span>
                    <span>Emergency Only</span>
                  </div>
                </div>

                <div class="alert alert-info mt-3 mb-0">
                  <i class="bi bi-info-circle me-2"></i>
                  <strong>Emergency Services:</strong> Available 24/7 for urgent medical needs.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Department Contact Section -->
    <section class="section">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center mb-5">
            <h2 class="section-title" data-aos="fade-up">Department Contacts</h2>
            <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Direct contact information for specific departments and services.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-3 col-md-6 mb-4" *ngFor="let department of departments; let i = index"
               data-aos="fade-up" [attr.data-aos-delay]="(i + 1) * 100">
            <div class="department-card text-center h-100">
              <i [class]="department.icon" class="fs-1 text-primary-custom mb-3"></i>
              <h5>{{ department.name }}</h5>
              <p class="text-muted small">{{ department.description }}</p>
              <div class="contact-info">
                <p class="mb-1">
                  <i class="bi bi-telephone me-2"></i>
                  <a [href]="'tel:' + department.phone">{{ department.phone }}</a>
                </p>
                <p class="mb-0">
                  <i class="bi bi-envelope me-2"></i>
                  <a [href]="'mailto:' + department.email">{{ department.email }}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Modal -->
    <div class="modal fade" id="contactSuccessModal" tabindex="-1" aria-labelledby="contactSuccessModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title" id="contactSuccessModalLabel">
              <i class="bi bi-check-circle me-2"></i>Message Sent Successfully!
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body text-center">
            <i class="bi bi-envelope-check fs-1 text-success mb-3"></i>
            <h4>Thank you for contacting us!</h4>
            <p class="mb-3">
              Your message has been received and our team will respond to you within 24 hours.
            </p>
            <div class="alert alert-info">
              <strong>Reference Number:</strong><br>
              <span class="fw-bold">{{ messageReference }}</span>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-success" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-card {
      background: white;
      padding: 2rem;
      border-radius: 15px;
      box-shadow: var(--shadow);
      transition: all 0.3s ease;
    }

    .contact-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-hover);
    }

    .contact-icon {
      width: 80px;
      height: 80px;
      background: var(--light-blue);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      font-size: 2rem;
      color: var(--primary-color);
    }

    .map-container {
      border-radius: 15px;
      overflow: hidden;
      box-shadow: var(--shadow);
    }

    .office-hours .border-bottom:last-child {
      border-bottom: none !important;
    }

    .department-card {
      background: white;
      padding: 2rem 1.5rem;
      border-radius: 15px;
      box-shadow: var(--shadow);
      transition: all 0.3s ease;
    }

    .department-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-hover);
    }

    .contact-info a {
      color: var(--primary-color);
      text-decoration: none;
      font-size: 0.9rem;
    }

    .contact-info a:hover {
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .contact-card,
      .department-card {
        padding: 1.5rem;
      }
      
      .map-container iframe {
        height: 250px;
      }
    }
  `]
})
export class ContactComponent implements OnInit, AfterViewInit {
  contactForm!: FormGroup;
  isSubmitting = false;
  messageReference = '';

  departments = [
    {
      name: 'Emergency',
      icon: 'bi bi-hospital',
      description: '24/7 emergency medical services',
      phone: '(555) 911-1111',
      email: 'emergency&#64;healthbridge.com'
    },
    {
      name: 'Cardiology',
      icon: 'bi bi-heart-pulse',
      description: 'Heart and cardiovascular care',
      phone: '(555) 123-4570',
      email: 'cardiology&#64;healthbridge.com'
    },
    {
      name: 'Pediatrics',
      icon: 'bi bi-person-hearts',
      description: 'Specialized care for children',
      phone: '(555) 123-4571',
      email: 'pediatrics&#64;healthbridge.com'
    },
    {
      name: 'Surgery',
      icon: 'bi bi-bandaid',
      description: 'Surgical procedures and consultations',
      phone: '(555) 123-4572',
      email: 'surgery&#64;healthbridge.com'
    },
    {
      name: 'Radiology',
      icon: 'bi bi-x-diamond',
      description: 'Imaging and diagnostic services',
      phone: '(555) 123-4573',
      email: 'radiology&#64;healthbridge.com'
    },
    {
      name: 'Neurology',
      icon: 'bi bi-brain',
      description: 'Brain and nervous system care',
      phone: '(555) 123-4574',
      email: 'neurology&#64;healthbridge.com'
    },
    {
      name: 'Oncology',
      icon: 'bi bi-shield-plus',
      description: 'Cancer treatment and care',
      phone: '(555) 123-4575',
      email: 'oncology&#64;healthbridge.com'
    },
    {
      name: 'Billing',
      icon: 'bi bi-credit-card',
      description: 'Billing and insurance questions',
      phone: '(555) 123-4576',
      email: 'billing&#64;healthbridge.com'
    }
  ];

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.initializeForm();
  }

  ngAfterViewInit() {
    // Initialize any jQuery plugins if needed
  }

  private initializeForm() {
    this.contactForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      newsletter: [false]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      
      // Generate message reference
      this.messageReference = 'MSG' + Math.random().toString(36).substr(2, 9).toUpperCase();
      
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        this.showSuccessModal();
        this.contactForm.reset();
      }, 2000);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach(key => {
        const control = this.contactForm.get(key);
        if (control) {
          control.markAsTouched();
        }
      });
    }
  }

  private showSuccessModal() {
    setTimeout(() => {
      const modalElement = document.getElementById('contactSuccessModal');
      if (modalElement && typeof (window as any).bootstrap !== 'undefined') {
        new (window as any).bootstrap.Modal(modalElement).show();
      }
    }, 100);
  }
}