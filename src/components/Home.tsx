import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Wrench, Building, Flame, CheckCircle, Users, Award, Clock, Shield, Star, MapPin, Phone, Mail } from 'lucide-react';
import images from '../assets/images';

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
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Mechanical Engineering',
      description: 'HVAC, ventilation, and mechanical systems for optimal building performance.'
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Plumbing Engineering',
      description: 'Comprehensive plumbing and water management solutions.'
    },
    {
      icon: <Flame className="w-8 h-8" />,
      title: 'Fire Protection',
      description: 'Advanced fire safety and protection systems for your building.'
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
      description: 'Complete electrical systems design for a 50-story office building'
    },
    {
      title: 'Hospital HVAC System',
      category: 'Mechanical Engineering',
      image: images.projects.project2,
      description: 'Advanced HVAC and ventilation systems for a modern hospital'
    },
    {
      title: 'Residential Complex',
      category: 'Plumbing Engineering',
      image: images.projects.project3,
      description: 'Comprehensive plumbing solutions for a 200-unit residential complex'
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
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${slide.image})`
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
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive MEPF engineering solutions tailored to your project needs</p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Power Cafe?</h2>
            <p>We deliver excellence through expertise, innovation, and reliability</p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section">
        <div className="container">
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
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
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
      <section className="section contact-preview-section">
        <div className="container">
          <div className="contact-preview-content">
            <div className="contact-info">
              <h2>Ready to Get Started?</h2>
              <p>Contact us today for a free consultation and quote</p>
              <div className="contact-details">
                <div className="contact-item">
                  <Phone className="w-5 h-5" />
                  <div>
                    <h4>Phone</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail className="w-5 h-5" />
                  <div>
                    <h4>Email</h4>
                    <p>info@powercafe.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin className="w-5 h-5" />
                  <div>
                    <h4>Address</h4>
                    <p>123 Power Street, Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-cta">
              <Link to="/contact" className="btn btn-primary btn-large">
                Get Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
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