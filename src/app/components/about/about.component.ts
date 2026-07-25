import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- About Hero Section -->
    <section class="section pt-5 mt-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6" data-aos="fade-right">
            <h1 class="display-4 fw-bold text-primary-custom mb-4">About HealthBridge</h1>
            <p class="lead mb-4">
              For over a decade, HealthBridge has been at the forefront of healthcare innovation, 
              providing comprehensive medical services with a commitment to excellence and compassion.
            </p>
            <p class="mb-4">
              Our mission is to bridge the gap between advanced medical technology and personalized patient care, 
              ensuring that every individual receives the highest quality healthcare in a comfortable and supportive environment.
            </p>
            <div class="d-flex flex-wrap gap-3">
              <div class="achievement-badge">
                <i class="bi bi-award text-primary-custom me-2"></i>
                <span>JCI Accredited</span>
              </div>
              <div class="achievement-badge">
                <i class="bi bi-shield-check text-primary-custom me-2"></i>
                <span>ISO Certified</span>
              </div>
              <div class="achievement-badge">
                <i class="bi bi-star-fill text-warning me-2"></i>
                <span>5-Star Rating</span>
              </div>
            </div>
          </div>
          <div class="col-lg-6" data-aos="fade-left">
            <img 
              src="https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Medical Team" 
              class="img-fluid rounded shadow-lg"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Mission, Vision, Values Section -->
    <section class="section bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="card h-100 border-0 shadow-custom">
              <div class="card-body text-center p-4">
                <div class="service-icon mb-3">
                  <i class="bi bi-bullseye"></i>
                </div>
                <h3 class="card-title h4 mb-3">Our Mission</h3>
                <p class="card-text">
                  To provide exceptional healthcare services that improve the quality of life for our patients 
                  through innovative treatments, compassionate care, and medical excellence.
                </p>
              </div>
            </div>
          </div>
          
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="card h-100 border-0 shadow-custom">
              <div class="card-body text-center p-4">
                <div class="service-icon mb-3">
                  <i class="bi bi-eye"></i>
                </div>
                <h3 class="card-title h4 mb-3">Our Vision</h3>
                <p class="card-text">
                  To be the leading healthcare provider, recognized for our commitment to patient-centered care, 
                  medical innovation, and community health improvement.
                </p>
              </div>
            </div>
          </div>
          
          <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div class="card h-100 border-0 shadow-custom">
              <div class="card-body text-center p-4">
                <div class="service-icon mb-3">
                  <i class="bi bi-heart"></i>
                </div>
                <h3 class="card-title h4 mb-3">Our Values</h3>
                <p class="card-text">
                  Compassion, integrity, excellence, and innovation guide everything we do. 
                  We believe in treating every patient with dignity, respect, and personalized attention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Department Section -->
    <section class="section">
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <h2 class="section-title" data-aos="fade-up">Our Departments</h2>
            <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Comprehensive medical specialties under one roof, staffed by expert physicians and equipped with the latest technology.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-3 col-md-6 mb-4" *ngFor="let department of departments; let i = index" 
               data-aos="fade-up" [attr.data-aos-delay]="(i + 1) * 100">
            <div class="service-card">
              <div class="service-icon">
                <i [class]="department.icon"></i>
              </div>
              <h4 class="h5 mb-3">{{ department.name }}</h4>
              <p class="text-muted">{{ department.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="section bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <h2 class="section-title" data-aos="fade-up">Meet Our Leadership Team</h2>
            <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Experienced medical professionals dedicated to providing exceptional healthcare services.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-4 col-md-6 mb-4" *ngFor="let member of teamMembers; let i = index"
               data-aos="fade-up" [attr.data-aos-delay]="(i + 1) * 100">
            <div class="card border-0 shadow-custom">
              <img [src]="member.image" [alt]="member.name" class="card-img-top" style="height: 300px; object-fit: cover;">
              <div class="card-body text-center p-4">
                <h5 class="card-title">{{ member.name }}</h5>
                <p class="text-primary-custom fw-semibold">{{ member.position }}</p>
                <p class="card-text text-muted">{{ member.description }}</p>
                <div class="social-links">
                  <a href="#" class="btn btn-outline-primary btn-sm me-2" aria-label="LinkedIn">
                    <i class="bi bi-linkedin"></i>
                  </a>
                  <a href="#" class="btn btn-outline-primary btn-sm" aria-label="Twitter">
                    <i class="bi bi-twitter"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Facilities Section -->
    <section class="section">
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <h2 class="section-title" data-aos="fade-up">State-of-the-Art Facilities</h2>
            <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Modern medical equipment and comfortable environments designed for optimal patient care and recovery.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-6 mb-4" data-aos="fade-right">
            <img 
              src="https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Modern Operating Room" 
              class="img-fluid rounded shadow-lg"
            >
          </div>
          <div class="col-lg-6 mb-4" data-aos="fade-left">
            <h3 class="h4 mb-3">Advanced Medical Technology</h3>
            <p class="mb-4">
              Our facilities feature the latest in medical technology, including advanced diagnostic equipment, 
              modern operating theaters, and comfortable patient rooms designed for healing and recovery.
            </p>
            <ul class="list-unstyled">
              <li class="mb-2">
                <i class="bi bi-check-circle-fill text-success me-2"></i>
                Digital Imaging and Radiology
              </li>
              <li class="mb-2">
                <i class="bi bi-check-circle-fill text-success me-2"></i>
                Minimally Invasive Surgery Suites
              </li>
              <li class="mb-2">
                <i class="bi bi-check-circle-fill text-success me-2"></i>
                Advanced ICU and Emergency Department
              </li>
              <li class="mb-2">
                <i class="bi bi-check-circle-fill text-success me-2"></i>
                Comprehensive Laboratory Services
              </li>
              <li class="mb-2">
                <i class="bi bi-check-circle-fill text-success me-2"></i>
                Rehabilitation and Physical Therapy Centers
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .achievement-badge {
      background: #f8f9fa;
      padding: 8px 16px;
      border-radius: 25px;
      border: 1px solid #e9ecef;
      font-size: 0.9rem;
      font-weight: 500;
    }
  `]
})
export class AboutComponent implements OnInit {
  departments = [
    {
      name: 'Cardiology',
      icon: 'bi bi-heart-pulse',
      description: 'Heart and cardiovascular care with advanced cardiac procedures.'
    },
    {
      name: 'Neurology',
      icon: 'bi bi-brain',
      description: 'Comprehensive neurological care for brain and nervous system disorders.'
    },
    {
      name: 'Pediatrics',
      icon: 'bi bi-person-hearts',
      description: 'Specialized medical care for infants, children, and adolescents.'
    },
    {
      name: 'Orthopedics',
      icon: 'bi bi-crutch',
      description: 'Treatment of musculoskeletal system including bones and joints.'
    },
    {
      name: 'Oncology',
      icon: 'bi bi-shield-plus',
      description: 'Comprehensive cancer care with latest treatment protocols.'
    },
    {
      name: 'Emergency',
      icon: 'bi bi-hospital',
      description: '24/7 emergency medical services with rapid response team.'
    },
    {
      name: 'Radiology',
      icon: 'bi bi-x-diamond',
      description: 'Advanced imaging services including MRI, CT, and ultrasound.'
    },
    {
      name: 'Surgery',
      icon: 'bi bi-bandaid',
      description: 'Minimally invasive surgical procedures with expert surgeons.'
    }
  ];

  teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      position: 'Chief Medical Officer',
      description: 'Leading cardiologist with over 20 years of experience in cardiovascular medicine.',
      image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Michael Chen',
      position: 'Director of Surgery',
      description: 'Renowned surgeon specializing in minimally invasive procedures and robotics.',
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Emily Rodriguez',
      position: 'Head of Pediatrics',
      description: 'Dedicated pediatrician with expertise in child healthcare and development.',
      image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  constructor() {}

  ngOnInit() {}
}