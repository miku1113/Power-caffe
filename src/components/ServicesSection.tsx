import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Wrench, Building, Flame } from 'lucide-react';
import images from '../assets/images';
import '../styles/NewServices.css';

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Electrical Engineering',
      description: 'Complete electrical systems design and implementation.',
      details: [
        'Power Distribution Systems',
        'Lighting Design & Controls',
        'Emergency Power Systems',
        'Smart Building Integration'
      ]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Mechanical Engineering',
      description: 'Advanced HVAC and mechanical system solutions.',
      details: [
        'HVAC System Design',
        'Energy Efficiency Solutions',
        'Building Automation',
        'Sustainable Systems'
      ]
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Plumbing Engineering',
      description: 'Innovative water management solutions.',
      details: [
        'Water Supply Systems',
        'Drainage Solutions',
        'Hot Water Systems',
        'Water Conservation'
      ]
    },
    {
      icon: <Flame className="w-8 h-8" />,
      title: 'Fire Protection',
      description: 'Comprehensive fire safety systems.',
      details: [
        'Fire Detection Systems',
        'Sprinkler Design',
        'Emergency Response',
        'Code Compliance'
      ]
    }
  ];

  return (
    <section className="services-section">
      <div className="services-layout">
        <div className="services-content">
          <div className="section-header text-left">
            <span className="section-subtitle">Our Expertise</span>
            <h2>Engineering Solutions</h2>
            <p>We deliver innovative engineering solutions tailored to modern building requirements, focusing on efficiency and sustainability.</p>
          </div>
          
          <div className="services-list">
            {services.map((service, index) => (
              <div key={index} className="service-item">
                <div className="service-item-header">
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                </div>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.details.map((detail, i) => (
                    <li key={i}>• {detail}</li>
                  ))}
                </ul>
                <Link to={`/services/${service.title.toLowerCase().replace(' ', '-')}`} className="learn-more">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="services-image-container">
          <img 
            src={images.gallery.gallery1}
            alt="Engineering Services"
            className="main-service-image"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
