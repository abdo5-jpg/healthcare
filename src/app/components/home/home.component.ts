import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="hero-content">
              <h1 class="hero-title">Your Health, Our Priority</h1>
              <p class="hero-subtitle">
                Experience world-class healthcare with compassionate care, cutting-edge technology, 
                and expert medical professionals dedicated to your wellbeing.
              </p>
              <div class="hero-buttons">
                <a routerLink="/booking" class="btn btn-primary btn-lg me-3">Book Appointment</a>
                <a routerLink="/about" class="btn btn-outline-light btn-lg">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Stats Section -->
    <section class="section bg-light-custom">
      <div class="container">
        <div class="row text-center">
          <div class="col-md-3 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="stat-item">
              <h3 class="text-primary-custom display-4 fw-bold">15+</h3>
              <p class="h5">Medical Specialties</p>
            </div>
          </div>
          <div class="col-md-3 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="stat-item">
              <h3 class="text-primary-custom display-4 fw-bold">50+</h3>
              <p class="h5">Expert Doctors</p>
            </div>
          </div>
          <div class="col-md-3 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div class="stat-item">
              <h3 class="text-primary-custom display-4 fw-bold">10K+</h3>
              <p class="h5">Happy Patients</p>
            </div>
          </div>
          <div class="col-md-3 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="400">
            <div class="stat-item">
              <h3 class="text-primary-custom display-4 fw-bold">24/7</h3>
              <p class="h5">Emergency Care</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Services Section -->
    <section class="section">
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <h2 class="section-title" data-aos="fade-up">Our Services</h2>
            <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Comprehensive healthcare services designed to meet all your medical needs with excellence and compassion.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-heart-pulse"></i>
              </div>
              <h4 class="h5 mb-3">Cardiology</h4>
              <p class="text-muted">
                Comprehensive heart care with state-of-the-art diagnostic equipment and experienced cardiologists.
              </p>
            </div>
          </div>
          
          <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-person-hearts"></i>
              </div>
              <h4 class="h5 mb-3">Pediatrics</h4>
              <p class="text-muted">
                Specialized care for children with a gentle approach and child-friendly environment.
              </p>
            </div>
          </div>
          
          <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-clipboard2-pulse"></i>
              </div>
              <h4 class="h5 mb-3">Diagnostics</h4>
              <p class="text-muted">
                Advanced diagnostic services including MRI, CT scans, and comprehensive lab testing.
              </p>
            </div>
          </div>
          
          <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-hospital"></i>
              </div>
              <h4 class="h5 mb-3">Emergency Care</h4>
              <p class="text-muted">
                24/7 emergency services with rapid response and life-saving medical interventions.
              </p>
            </div>
          </div>
          
          <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-bandaid"></i>
              </div>
              <h4 class="h5 mb-3">Surgery</h4>
              <p class="text-muted">
                Minimally invasive surgical procedures with expert surgeons and modern operating theaters.
              </p>
            </div>
          </div>
          
          <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-brain"></i>
              </div>
              <h4 class="h5 mb-3">Neurology</h4>
              <p class="text-muted">
                Specialized neurological care for brain and nervous system disorders with cutting-edge treatments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="section bg-gradient text-white">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6" data-aos="fade-right">
            <h2 class="display-5 fw-bold mb-4">Why Choose HealthBridge?</h2>
            <p class="lead mb-4">
              We combine medical excellence with compassionate care to provide you with the best healthcare experience.
            </p>
            <div class="row">
              <div class="col-sm-6 mb-3">
                <div class="d-flex align-items-center">
                  <i class="bi bi-check-circle-fill me-3 fs-4"></i>
                  <span>Expert Medical Team</span>
                </div>
              </div>
              <div class="col-sm-6 mb-3">
                <div class="d-flex align-items-center">
                  <i class="bi bi-check-circle-fill me-3 fs-4"></i>
                  <span>Modern Facilities</span>
                </div>
              </div>
              <div class="col-sm-6 mb-3">
                <div class="d-flex align-items-center">
                  <i class="bi bi-check-circle-fill me-3 fs-4"></i>
                  <span>Personalized Care</span>
                </div>
              </div>
              <div class="col-sm-6 mb-3">
                <div class="d-flex align-items-center">
                  <i class="bi bi-check-circle-fill me-3 fs-4"></i>
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
            <a routerLink="/about" class="btn btn-light btn-lg mt-3">Learn More About Us</a>
          </div>
          <div class="col-lg-6" data-aos="fade-left">
            <img 
              src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Modern Hospital Interior" 
              class="img-fluid rounded shadow-lg"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section bg-light-custom">
      <div class="container text-center">
        <div class="row justify-content-center">
          <div class="col-lg-8" data-aos="fade-up">
            <h2 class="section-title">Ready to Take Care of Your Health?</h2>
            <p class="section-subtitle">
              Book an appointment today and experience the HealthBridge difference. Our medical experts are ready to provide you with exceptional care.
            </p>
            <div class="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <a routerLink="/booking" class="btn btn-primary btn-lg">
                <i class="bi bi-calendar-check me-2"></i>Book Appointment
              </a>
              <a routerLink="/contact" class="btn btn-outline-primary btn-lg">
                <i class="bi bi-telephone me-2"></i>Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}