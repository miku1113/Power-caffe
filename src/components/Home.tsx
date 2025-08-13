import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, Clock, Shield, Star, MapPin, Phone, Mail } from 'lucide-react';
import ServicesSection from './ServicesSection';
import images from '../assets/images';
import '../styles/Services.css';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      title: "Innovative Engineering Solutions for Modern Buildings",
      subtitle: "State-of-the-art MEPF systems designed for efficiency and sustainability",
      description: "Complete Mechanical, Electrical, Plumbing, and Fire Protection solutions for your projects.",
      image: images.hero.hero1,
      buttonText: "Our Services",
      buttonLink: "/services"
    },
    {
      id: 2,
      title: "Expert MEPF Engineering Services",
      subtitle: "From concept to completion, we deliver excellence",
      description: "Professional engineering solutions with over 15 years of experience in the industry.",
      image: images.hero.hero2,
      buttonText: "Get Quote",
      buttonLink: "/contact"
    },
    {
      id: 3,
      title: "Comprehensive Building Systems Design",
      subtitle: "Optimizing performance and energy efficiency",
      description: "Advanced MEPF systems that ensure optimal performance and energy efficiency for modern buildings.",
      image: images.hero.hero3,
      buttonText: "View Projects",
      buttonLink: "/projects"
    }
  ];

  const services = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Electrical Engineering',
      description: 'Complete electrical systems design and implementation for modern buildings.',
      image: images.services.electrical,
      details: [
        'Power Distribution Systems',
        'Lighting Design',
        'Emergency Power Systems',
        'Smart Building Integration'
      ]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Mechanical Engineering',
      description: 'HVAC, ventilation, and mechanical systems for optimal building performance.',
      image: images.services.mechanical,
      details: [
        'HVAC System Design',
        'Energy Efficiency Solutions',
        'Ventilation Systems',
        'Building Automation'
      ]
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Plumbing Engineering',
      description: 'Comprehensive plumbing and water management solutions.',
      image: images.services.plumbing,
      details: [
        'Water Supply Systems',
        'Drainage Solutions',
        'Rainwater Harvesting',
        'Hot Water Systems'
      ]
    },
    {
      icon: <Flame className="w-8 h-8" />,
      title: 'Fire Protection',
      description: 'Advanced fire safety and protection systems for your building.',
      image: images.services.fire,
      details: [
        'Fire Detection Systems',
        'Sprinkler Design',
        'Emergency Response',
        'Safety Compliance'
      ]
    }
  ];

  const features = [
    {
      icon: <Award className="w-6 h-6" />,
      title: '15+ Years Experience',
      description: 'Decades of expertise in MEPF engineering'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Expert Team',
      description: 'Certified engineers and technicians'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Fast Delivery',
      description: 'Timely project completion and delivery'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Quality Assurance',
      description: 'Rigorous quality control processes'
    }
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '15+', label: 'Years Experience' },
    { number: '24/7', label: 'Support Available' }
  ];

  const testimonials = [
    {
      name: 'John Smith',
      position: 'Project Manager',
      company: 'ABC Construction',
      content: 'Power Cafe delivered exceptional MEPF solutions for our commercial project. Their expertise and attention to detail exceeded our expectations.',
      rating: 5
    },
    {
      name: 'Sarah Johnson',
      position: 'Director',
      company: 'XYZ Developers',
      content: 'Working with Power Cafe was a game-changer for our residential complex. Their innovative approach and professional service made all the difference.',
      rating: 5
    },
    {
      name: 'Michael Brown',
      position: 'CEO',
      company: 'Tech Solutions Inc',
      content: 'The team at Power Cafe provided comprehensive engineering solutions that perfectly aligned with our vision. Highly recommended!',
      rating: 5
    }
  ];

  const recentProjects = [
    {
      title: 'Commercial Office Complex',
      category: 'Electrical Engineering',
      image: images.projects.project1,
      description: 'Complete electrical systems design for a 50-story office building',
      details: 'State-of-the-art power distribution, smart lighting controls, and building automation'
    },
    {
      title: 'Hospital HVAC System',
      category: 'Mechanical Engineering',
      image: images.projects.project2,
      description: 'Advanced HVAC and ventilation systems for a modern hospital',
      details: 'Energy-efficient climate control with specialized medical facility requirements'
    },
    {
      title: 'Residential Complex',
      category: 'Plumbing Engineering',
      image: images.projects.project3,
      description: 'Comprehensive plumbing solutions for a 200-unit residential complex',
      details: 'Water management system with rainwater harvesting and efficient distribution'
    },
    {
      title: 'Shopping Mall',
      category: 'Fire Protection',
      image: images.projects.project4,
      description: 'Complete fire safety system for a large shopping complex',
      details: 'Advanced sprinkler systems, smoke detection, and emergency response setup'
    },
    {
      title: 'Data Center',
      category: 'Electrical Engineering',
      image: images.projects.project5,
      description: 'Mission-critical power systems for a major data center',
      details: 'Redundant power supply, UPS systems, and precision cooling solutions'
    },
    {
      title: 'Hotel Complex',
      category: 'MEP Integration',
      image: images.projects.project6,
      description: 'Integrated MEP solutions for a luxury hotel',
      details: 'Seamless integration of all mechanical, electrical, and plumbing systems'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }, (_, i) => (
      <Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
    ));
  };

  return (
    <div className="home">
      {/* Hero Slider Section */}
      <section className="hero-slider">
        <div className="hero-slides">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="hero-content">
                <h1>{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <p className="hero-description">{slide.description}</p>
                <div className="hero-buttons">
                  <Link to={slide.buttonLink} className="btn btn-primary">
                    {slide.buttonText}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/contact" className="btn btn-secondary">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slide Navigation */}
        <button className="slide-nav prev" onClick={prevSlide}>
          ‹
        </button>
        <button className="slide-nav next" onClick={nextSlide}>
          ›
        </button>

        {/* Slide Indicators */}
        <div className="slide-indicators">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Services Section */}
      {/* Services Section */}
      <ServicesSection />              <div className="services-list">
                {services.map((service, index) => (
                  <div key={index} className="service-item">
                    <div className="service-item-header">
                      <div className="service-icon">
                        {service.icon}
                      </div>
                      <h3>{service.title}</h3>
                    </div>
                    <p className="service-description">{service.description}</p>
                    <ul className="service-features">
                      {service.details.map((detail, i) => (
                        <li key={i}>
                          <CheckCircle className="w-4 h-4" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to={`/services#${service.title.toLowerCase().replace(' ', '-')}`} className="service-link">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="features-content">
            <div className="features-image">
              <img 
                src={images.gallery.gallery1} 
                alt="Engineering Excellence" 
              />
            </div>
            <div className="features-info">
              <div className="section-header text-left">
                <h2>Why Choose Power Cafe?</h2>
                <p>We deliver excellence through expertise, innovation, and reliability</p>
              </div>
              
              <div className="features-grid">
                {features.map((feature, index) => (
                  <div key={index} className="feature-card">
                    <div className="feature-icon">
                      {feature.icon}
                    </div>
                    <div className="feature-content">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section 
        className="section stats-section"
        style={{
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.9), rgba(30, 64, 175, 0.9)), url(${images.gallery.gallery1})`
        }}
      >
        <div className="container">
          <div className="stats-header">
            <h2>Our Success in Numbers</h2>
            <p>Proven track record of excellence in MEPF engineering</p>
          </div>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section className="section projects-section">
        <div className="container">
          <div className="section-header">
            <h2>Recent Projects</h2>
            <p>Explore some of our latest successful MEPF engineering projects</p>
          </div>
          
          <div className="projects-grid">
            {recentProjects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <span className="project-category">{project.category}</span>
                  </div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-details">
                    <p>{project.details}</p>
                  </div>
                  <Link to="/projects" className="btn btn-primary">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="projects-footer">
            <Link to="/projects" className="btn btn-primary btn-large">
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Clients Say</h2>
            <p>Don't just take our word for it - hear from our satisfied clients</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.position}, {testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview Section */}
      <section 
        className="section contact-preview-section"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${images.gallery.gallery2})`
        }}
      >
        <div className="container">
          <div className="contact-preview-content">
            <div className="contact-info">
              <h2>Ready to Get Started?</h2>
              <p>Contact us today for a free consultation and quote</p>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>info@powercafe.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4>Address</h4>
                    <p>123 Power Street, Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-form-preview">
              <div className="form-card">
                <h3>Get a Quick Quote</h3>
                <Link to="/contact" className="btn btn-primary btn-large">
                  Contact Us Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Get in touch with us for a free consultation and quote</p>
            <Link to="/contact" className="btn btn-primary">
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 