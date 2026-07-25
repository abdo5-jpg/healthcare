import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-timeline',
  template: `
    <!-- Timeline Hero Section -->
    <section class="section pt-5 mt-5 bg-light-custom">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center">
            <h1 class="display-4 fw-bold text-primary-custom mb-4" data-aos="fade-up">Our Journey</h1>
            <p class="lead mb-5" data-aos="fade-up" data-aos-delay="100">
              From a small clinic to a leading healthcare institution - discover the milestones that shaped HealthBridge into what it is today.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline Section -->
    <section class="section">
      <div class="container">
        <div class="timeline">
          <div class="timeline-item" *ngFor="let item of timelineData; let i = index"
               data-aos="fade-up" [attr.data-aos-delay]="(i + 1) * 200">
            <div class="timeline-content">
              <div class="d-flex align-items-center mb-3">
                <div class="timeline-icon me-3">
                  <i [class]="item.icon" class="fs-3 text-primary-custom"></i>
                </div>
                <div>
                  <h3 class="timeline-year text-primary-custom mb-1">{{ item.year }}</h3>
                  <h4 class="timeline-title h5 mb-0">{{ item.title }}</h4>
                </div>
              </div>
              <p class="timeline-description text-muted mb-3">{{ item.description }}</p>
              <div class="timeline-stats" *ngIf="item.stats">
                <div class="row">
                  <div class="col-md-6" *ngFor="let stat of item.stats">
                    <div class="stat-item mb-2">
                      <strong class="text-primary-custom">{{ stat.value }}</strong>
                      <span class="text-muted ms-2">{{ stat.label }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Achievements Section -->
    <section class="section bg-gradient text-white">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 text-center">
            <h2 class="display-5 fw-bold mb-4" data-aos="fade-up">Our Achievements</h2>
            <p class="lead mb-5" data-aos="fade-up" data-aos-delay="100">
              Recognition and awards that reflect our commitment to excellence in healthcare.
            </p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-lg-3 col-md-6 mb-4" *ngFor="let achievement of achievements; let i = index"
               data-aos="fade-up" [attr.data-aos-delay]="(i + 1) * 100">
            <div class="achievement-card text-center p-4">
              <i [class]="achievement.icon" class="fs-1 mb-3 text-warning"></i>
              <h4 class="h5 mb-2">{{ achievement.title }}</h4>
              <p class="mb-0">{{ achievement.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Future Vision Section -->
    <section class="section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6" data-aos="fade-right">
            <h2 class="display-5 fw-bold text-primary-custom mb-4">Looking Ahead</h2>
            <p class="lead mb-4">
              Our vision for the future includes continued innovation, expanded services, 
              and enhanced patient care experiences.
            </p>
            <div class="future-goals">
              <div class="goal-item mb-3" *ngFor="let goal of futureGoals">
                <i class="bi bi-arrow-right-circle-fill text-primary-custom me-3"></i>
                <span>{{ goal }}</span>
              </div>
            </div>
            <a routerLink="/contact" class="btn btn-primary btn-lg mt-4">Join Our Journey</a>
          </div>
          <div class="col-lg-6" data-aos="fade-left">
            <img 
              src="https://images.pexels.com/photos/3786128/pexels-photo-3786128.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Future of Healthcare" 
              class="img-fluid rounded shadow-lg"
            >
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .timeline-icon {
      width: 60px;
      height: 60px;
      background: var(--light-blue);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .achievement-card {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 15px;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      transition: all 0.3s ease;
    }

    .achievement-card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.15);
    }

    .goal-item {
      font-size: 1.1rem;
      display: flex;
      align-items: center;
    }

    .stat-item {
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .timeline-content {
        padding: 1.5rem;
      }
      
      .timeline-icon {
        width: 50px;
        height: 50px;
      }
    }
  `]
})
export class TimelineComponent implements OnInit {
  timelineData = [
    {
      year: '2010',
      title: 'Foundation of HealthBridge',
      description: 'Started as a small community clinic with a vision to provide quality healthcare to everyone.',
      icon: 'bi bi-house-heart',
      stats: [
        { value: '5', label: 'Doctors' },
        { value: '20', label: 'Beds' }
      ]
    },
    {
      year: '2012',
      title: 'First Expansion',
      description: 'Added specialized departments including cardiology and pediatrics to serve more patients.',
      icon: 'bi bi-building-add',
      stats: [
        { value: '15', label: 'Doctors' },
        { value: '50', label: 'Beds' }
      ]
    },
    {
      year: '2015',
      title: 'Technology Integration',
      description: 'Introduced digital health records and telemedicine services to improve patient care.',
      icon: 'bi bi-cpu',
      stats: [
        { value: '25', label: 'Doctors' },
        { value: '100', label: 'Beds' }
      ]
    },
    {
      year: '2017',
      title: 'Advanced Diagnostics Center',
      description: 'Opened state-of-the-art diagnostic center with MRI, CT scan, and advanced laboratory facilities.',
      icon: 'bi bi-x-diamond',
      stats: [
        { value: '35', label: 'Doctors' },
        { value: '150', label: 'Beds' }
      ]
    },
    {
      year: '2019',
      title: 'Surgical Excellence',
      description: 'Launched minimally invasive surgery center with robotic surgery capabilities.',
      icon: 'bi bi-robot',
      stats: [
        { value: '45', label: 'Doctors' },
        { value: '200', label: 'Beds' }
      ]
    },
    {
      year: '2021',
      title: 'Pandemic Response',
      description: 'Successfully managed COVID-19 response with dedicated facilities and safety protocols.',
      icon: 'bi bi-shield-plus',
      stats: [
        { value: '50', label: 'Doctors' },
        { value: '250', label: 'Beds' }
      ]
    },
    {
      year: '2023',
      title: 'Digital Health Platform',
      description: 'Launched comprehensive digital health platform with AI-assisted diagnostics.',
      icon: 'bi bi-phone',
      stats: [
        { value: '60', label: 'Doctors' },
        { value: '300', label: 'Beds' }
      ]
    },
    {
      year: '2025',
      title: 'Future Vision',
      description: 'Continuing to innovate with personalized medicine and expanded community outreach programs.',
      icon: 'bi bi-rocket',
      stats: [
        { value: '75+', label: 'Doctors' },
        { value: '400+', label: 'Beds' }
      ]
    }
  ];

  achievements = [
    {
      title: 'JCI Accreditation',
      description: 'International quality certification',
      icon: 'bi bi-award'
    },
    {
      title: 'Best Hospital 2023',
      description: 'Regional healthcare excellence award',
      icon: 'bi bi-trophy'
    },
    {
      title: 'Patient Safety Award',
      description: 'Recognition for outstanding safety measures',
      icon: 'bi bi-shield-check'
    },
    {
      title: 'Innovation Leader',
      description: 'Technology adoption in healthcare',
      icon: 'bi bi-lightbulb'
    }
  ];

  futureGoals = [
    'Expand telemedicine services globally',
    'Implement AI-driven diagnostic tools',
    'Open satellite clinics in rural areas',
    'Launch medical research institute',
    'Achieve carbon-neutral operations',
    'Enhance patient experience programs'
  ];

  constructor() {}

  ngOnInit() {}
}