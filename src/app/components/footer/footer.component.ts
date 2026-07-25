import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="row">
          <!-- Company Info -->
          <div class="col-lg-4 col-md-6 mb-4">
            <h5 class="mb-3">
              <i class="bi bi-heart-pulse me-2"></i>HealthBridge
            </h5>
            <p class="text-muted mb-4">
              Your trusted healthcare partner providing comprehensive medical services with cutting-edge technology and compassionate care since 2010.
            </p>
            <div class="social-icons">
              <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
              <a href="#" aria-label="Twitter"><i class="bi bi-twitter"></i></a>
              <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
              <a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
            </div>
          </div>
          
          <!-- Quick Links -->
          <div class="col-lg-2 col-md-6 mb-4">
            <h5>Quick Links</h5>
            <ul class="list-unstyled">
              <li class="mb-2"><a routerLink="/">Home</a></li>
              <li class="mb-2"><a routerLink="/about">About Us</a></li>
              <li class="mb-2"><a routerLink="/timeline">Our Journey</a></li>
              <li class="mb-2"><a routerLink="/testimonials">Testimonials</a></li>
              <li class="mb-2"><a routerLink="/contact">Contact Us</a></li>
            </ul>
          </div>
          
          <!-- Services -->
          <div class="col-lg-2 col-md-6 mb-4">
            <h5>Services</h5>
            <ul class="list-unstyled">
              <li class="mb-2"><a href="#">Cardiology</a></li>
              <li class="mb-2"><a href="#">Neurology</a></li>
              <li class="mb-2"><a href="#">Pediatrics</a></li>
              <li class="mb-2"><a href="#">Emergency Care</a></li>
              <li class="mb-2"><a href="#">Surgery</a></li>
            </ul>
          </div>
          
          <!-- Contact Info -->
          <div class="col-lg-4 col-md-6 mb-4">
            <h5>Contact Information</h5>
            <ul class="list-unstyled">
              <li class="mb-2">
                <i class="bi bi-geo-alt me-2"></i>
                123 Healthcare Boulevard, Medical District, NY 10001
              </li>
              <li class="mb-2">
                <i class="bi bi-telephone me-2"></i>
                <a href="tel:+15551234567">(555) 123-4567</a>
              </li>
              <li class="mb-2">
              <i class="bi bi-envelope me-2"></i>
              <a href="mailto:info&#64;healthbridge.com">info&#64;healthbridge.com</a>
            </li>
              <li class="mb-2">
                <i class="bi bi-clock me-2"></i>
                Mon-Fri: 8AM-6PM, Sat: 9AM-4PM
              </li>
            </ul>
            
            <!-- Emergency Button -->
            <a href="tel:+15559111111" class="btn btn-danger btn-sm mt-3">
              <i class="bi bi-exclamation-triangle me-2"></i>Emergency: (555) 911-1111
            </a>
          </div>
        </div>
        
        <!-- Newsletter Signup -->
        <div class="row mt-4 pt-4 border-top">
          <div class="col-lg-8 mb-3">
            <h6 class="text-primary-custom">Stay Updated with Health Tips</h6>
            <p class="text-muted mb-0">Subscribe to our newsletter for the latest health information and medical updates.</p>
          </div>
          <div class="col-lg-4">
            <div class="input-group">
              <input type="email" class="form-control" placeholder="Enter your email" aria-label="Email address">
              <button class="btn btn-primary" type="button">
                <i class="bi bi-envelope"></i>
              </button>
            </div>
          </div>
        </div>
        
        <!-- Bottom Bar -->
        <div class="row mt-4 pt-4 border-top">
          <div class="col-md-6 text-center text-md-start">
            <p class="text-muted mb-0">
              &copy; {{ currentYear }} HealthBridge Medical Center. All rights reserved.
            </p>
          </div>
          <div class="col-md-6 text-center text-md-end">
            <div class="footer-links">
              <a href="#" class="text-muted me-3">Privacy Policy</a>
              <a href="#" class="text-muted me-3">Terms of Service</a>
              <a href="#" class="text-muted me-3">HIPAA Notice</a>
              <a href="#" class="text-muted">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent implements OnInit {
  currentYear = new Date().getFullYear();

  constructor() {}

  ngOnInit() {}
}