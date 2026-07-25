import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

declare var $: any;

// Extend jQuery interface for Bootstrap carousel
interface JQuery {
  carousel(options?: any): JQuery;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Testimonials Hero Section -->
    <section class="section pt-5 mt-5 bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center">
            <h1 class="display-4 fw-bold text-primary-custom mb-4" data-aos="fade-up">Patient Testimonials</h1>
            <p class="lead mb-5" data-aos="fade-up" data-aos-delay="100">
              Real stories from our patients about their healthcare journey with HealthBridge.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="section">
      <div class="container">
        <div class="row text-center">
          <div class="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="stat-card">
              <i class="bi bi-people fs-1 text-primary-custom mb-3"></i>
              <h3 class="display-6 fw-bold text-primary-custom">10,000+</h3>
              <p class="text-muted">Happy Patients</p>
            </div>
          </div>
          <div class="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="stat-card">
              <i class="bi bi-star-fill fs-1 text-warning mb-3"></i>
              <h3 class="display-6 fw-bold text-primary-custom">4.9</h3>
              <p class="text-muted">Average Rating</p>
            </div>
          </div>
          <div class="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
            <div class="stat-card">
              <i class="bi bi-chat-heart fs-1 text-success mb-3"></i>
              <h3 class="display-6 fw-bold text-primary-custom">95%</h3>
              <p class="text-muted">Satisfaction Rate</p>
            </div>
          </div>
          <div class="col-lg-3 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="400">
            <div class="stat-card">
              <i class="bi bi-hand-thumbs-up fs-1 text-info mb-3"></i>
              <h3 class="display-6 fw-bold text-primary-custom">98%</h3>
              <p class="text-muted">Recommend Us</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Carousel -->
    <section class="section bg-gradient text-white">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center mb-5">
            <h2 class="display-5 fw-bold mb-4" data-aos="fade-up">What Our Patients Say</h2>
            <p class="lead" data-aos="fade-up" data-aos-delay="100">
              Hear directly from our patients about their experience with our healthcare services.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-12" data-aos="fade-up" data-aos-delay="200">
            <div id="testimonialCarousel" class="carousel slide" data-bs-ride="carousel">
              <div class="carousel-indicators">
                <button 
                  type="button" 
                  data-bs-target="#testimonialCarousel" 
                  [attr.data-bs-slide-to]="i"
                  [class]="i === 0 ? 'active' : ''"
                  *ngFor="let testimonial of testimonials; let i = index"
                  [attr.aria-label]="'Slide ' + (i + 1)"
                ></button>
              </div>
              
              <div class="carousel-inner">
                <div 
                  class="carousel-item"
                  [class.active]="i === 0"
                  *ngFor="let testimonial of testimonials; let i = index"
                >
                  <div class="row justify-content-center">
                    <div class="col-lg-8">
                      <div class="testimonial-slide text-center">
                        <img 
                          [src]="testimonial.image" 
                          [alt]="testimonial.name" 
                          class="testimonial-avatar mb-4"
                        >
                        <div class="stars mb-3">
                          <i class="bi bi-star-fill" *ngFor="let star of getStars(testimonial.rating)"></i>
                        </div>
                        <blockquote class="blockquote">
                          <p class="lead">"{{ testimonial.text }}"</p>
                        </blockquote>
                        <figcaption class="blockquote-footer mt-3">
                          <strong>{{ testimonial.name }}</strong>
                          <cite class="d-block">{{ testimonial.treatment }}</cite>
                        </figcaption>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <button class="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
              </button>
              <button class="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Grid -->
    <section class="section">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center mb-5">
            <h2 class="section-title" data-aos="fade-up">More Patient Stories</h2>
            <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Read more testimonials from our satisfied patients across different departments.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-4 col-md-6 mb-4" *ngFor="let review of additionalReviews; let i = index"
               data-aos="fade-up" [attr.data-aos-delay]="(i + 1) * 100">
            <div class="testimonial-card">
              <div class="d-flex align-items-center mb-3">
                <img [src]="review.image" [alt]="review.name" class="testimonial-avatar-small me-3">
                <div>
                  <h5 class="mb-1">{{ review.name }}</h5>
                  <div class="stars">
                    <i class="bi bi-star-fill" *ngFor="let star of getStars(review.rating)"></i>
                  </div>
                </div>
              </div>
              <p class="text-muted mb-3">"{{ review.text }}"</p>
              <small class="text-primary-custom fw-semibold">{{ review.department }}</small>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Video Testimonials -->
    <section class="section bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center mb-5">
            <h2 class="section-title" data-aos="fade-up">Video Testimonials</h2>
            <p class="section-subtitle" data-aos="fade-up" data-aos-delay="100">
              Watch our patients share their experiences in their own words.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <div class="video-testimonial">
              <div class="video-placeholder">
                <img 
                  src="https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Video Testimonial" 
                  class="img-fluid rounded"
                >
                <div class="video-overlay">
                  <button class="btn btn-primary btn-lg rounded-circle">
                    <i class="bi bi-play-fill"></i>
                  </button>
                </div>
              </div>
              <div class="video-info mt-3">
                <h5>Sarah's Heart Surgery Recovery</h5>
                <p class="text-muted">Watch Sarah share her successful cardiac surgery experience.</p>
              </div>
            </div>
          </div>
          
          <div class="col-lg-6 mb-4" data-aos="fade-up" data-aos-delay="200">
            <div class="video-testimonial">
              <div class="video-placeholder">
                <img 
                  src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Video Testimonial" 
                  class="img-fluid rounded"
                >
                <div class="video-overlay">
                  <button class="btn btn-primary btn-lg rounded-circle">
                    <i class="bi bi-play-fill"></i>
                  </button>
                </div>
              </div>
              <div class="video-info mt-3">
                <h5>Family's Pediatric Care Journey</h5>
                <p class="text-muted">A family's experience with our pediatric department.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section bg-gradient text-white">
      <div class="container text-center">
        <div class="row justify-content-center">
          <div class="col-lg-8" data-aos="fade-up">
            <h2 class="display-5 fw-bold mb-4">Ready to Experience HealthBridge?</h2>
            <p class="lead mb-4">
              Join thousands of satisfied patients who have chosen HealthBridge for their healthcare needs.
            </p>
            <div class="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <a routerLink="/booking" class="btn btn-light btn-lg">
                <i class="bi bi-calendar-check me-2"></i>Book Your Appointment
              </a>
              <a routerLink="/contact" class="btn btn-outline-light btn-lg">
                <i class="bi bi-chat-dots me-2"></i>Share Your Story
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .stat-card {
      padding: 2rem;
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-5px);
    }

    .testimonial-slide {
      padding: 2rem;
    }

    .testimonial-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid rgba(255, 255, 255, 0.2);
    }

    .testimonial-avatar-small {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      object-fit: cover;
    }

    .carousel-indicators button {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid white;
      background-color: transparent;
    }

    .carousel-indicators button.active {
      background-color: white;
    }

    .video-testimonial {
      position: relative;
    }

    .video-placeholder {
      position: relative;
      overflow: hidden;
      border-radius: 15px;
    }

    .video-overlay {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    .video-overlay button {
      width: 80px;
      height: 80px;
      border: none;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }

    .video-overlay button:hover {
      transform: scale(1.1);
    }

    @media (max-width: 768px) {
      .testimonial-slide {
        padding: 1rem;
      }
      
      .testimonial-avatar {
        width: 80px;
        height: 80px;
      }
    }
  `]
})
export class TestimonialsComponent implements OnInit, AfterViewInit {
  testimonials = [
    {
      name: 'Jennifer Martinez',
      text: 'The cardiac surgery team at HealthBridge saved my life. Their expertise, care, and follow-up were exceptional. I couldn\'t have asked for better treatment.',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      treatment: 'Cardiac Surgery Patient'
    },
    {
      name: 'Robert Thompson',
      text: 'From diagnosis to recovery, the orthopedic team provided outstanding care. The minimally invasive surgery got me back on my feet faster than I expected.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
      treatment: 'Orthopedic Surgery Patient'
    },
    {
      name: 'Lisa Chen',
      text: 'The pediatric team made my daughter\'s treatment comfortable and stress-free. Their child-friendly approach and expertise gave us confidence throughout.',
      rating: 5,
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      treatment: 'Pediatric Patient Parent'
    }
  ];

  additionalReviews = [
    {
      name: 'Maria Rodriguez',
      text: 'Excellent emergency care when I needed it most. The staff was professional and caring.',
      rating: 5,
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      department: 'Emergency Department'
    },
    {
      name: 'David Kim',
      text: 'The diagnostic center provided quick and accurate results. Very impressed with the technology.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=200',
      department: 'Radiology'
    },
    {
      name: 'Sarah Johnson',
      text: 'Neurological care that exceeded expectations. Dr. Chen and team were fantastic.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=200',
      department: 'Neurology'
    },
    {
      name: 'Michael Brown',
      text: 'Cancer treatment with compassion and hope. The oncology team supported our family throughout.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=200',
      department: 'Oncology'
    },
    {
      name: 'Emily Davis',
      text: 'Maternity care that made our special day even more wonderful. Thank you to all the nurses.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      department: 'Maternity'
    },
    {
      name: 'James Wilson',
      text: 'Physical therapy team helped me recover fully. Professional and encouraging throughout.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1043472/pexels-photo-1043472.jpeg?auto=compress&cs=tinysrgb&w=200',
      department: 'Rehabilitation'
    }
  ];

  constructor() {}

  ngOnInit() {}

  ngAfterViewInit() {
    // Initialize Bootstrap carousel
    setTimeout(() => {
      if (typeof $ !== 'undefined') {
        $('#testimonialCarousel').carousel({
          interval: 5000,
          wrap: true
        });
      }
    }, 100);
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}