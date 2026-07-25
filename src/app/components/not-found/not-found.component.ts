import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="error-page">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-6">
            <div class="error-content" data-aos="fade-up">
              <div class="error-code">404</div>
              <h2 class="error-message">Page Not Found</h2>
              <p class="text-muted mb-4">
                The page you're looking for doesn't exist or has been moved. 
                Don't worry, our medical team is always available to help you find what you need.
              </p>
              
              <!-- Quick Navigation -->
              <div class="quick-nav mb-4">
                <h5 class="text-primary-custom mb-3">Where would you like to go?</h5>
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <a routerLink="/" class="btn btn-outline-primary w-100">
                      <i class="bi bi-house me-2"></i>Home
                    </a>
                  </div>
                  <div class="col-md-6 mb-3">
                    <a routerLink="/booking" class="btn btn-primary w-100">
                      <i class="bi bi-calendar-check me-2"></i>Book Appointment
                    </a>
                  </div>
                  <div class="col-md-6 mb-3">
                    <a routerLink="/about" class="btn btn-outline-primary w-100">
                      <i class="bi bi-info-circle me-2"></i>About Us
                    </a>
                  </div>
                  <div class="col-md-6 mb-3">
                    <a routerLink="/contact" class="btn btn-outline-primary w-100">
                      <i class="bi bi-telephone me-2"></i>Contact Us
                    </a>
                  </div>
                </div>
              </div>

              <!-- Emergency Contact -->
              <div class="emergency-contact bg-light-custom p-4 rounded">
                <h6 class="text-danger mb-2">
                  <i class="bi bi-exclamation-triangle me-2"></i>Medical Emergency?
                </h6>
                <p class="text-muted mb-2">If you have a medical emergency, don't wait.</p>
                <a href="tel:+15559111111" class="btn btn-danger">
                  <i class="bi bi-telephone-fill me-2"></i>Call Emergency: (555) 911-1111
                </a>
              </div>
            </div>
          </div>
          
          <!-- Helpful Animation -->
          <div class="col-lg-6" data-aos="fade-left">
            <div class="error-animation text-center">
              <img 
                src="https://images.pexels.com/photos/3279209/pexels-photo-3279209.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Medical Professional" 
                class="img-fluid rounded shadow-lg"
                style="max-height: 400px; object-fit: cover;"
              >
              <div class="mt-4">
                <h5 class="text-primary-custom">We're Here to Help</h5>
                <p class="text-muted">
                  Our medical team is available 24/7 to assist with your healthcare needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .error-content {
      text-align: center;
    }

    .quick-nav .btn {
      padding: 12px 20px;
      border-radius: 10px;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .quick-nav .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .emergency-contact {
      border: 2px solid #dc3545;
      border-radius: 15px !important;
    }

    .error-animation {
      padding-top: 2rem;
    }

    @media (max-width: 768px) {
      .error-code {
        font-size: 6rem;
      }
      
      .error-message {
        font-size: 1.3rem;
      }
      
      .quick-nav .btn {
        margin-bottom: 0.5rem;
      }
    }
  `]
})
export class NotFoundComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}