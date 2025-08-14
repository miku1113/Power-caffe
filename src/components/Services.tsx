import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Zap, Building, Flame, ArrowRight, CheckCircle } from 'lucide-react';
import images from '../assets/images';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Wrench />,
      title: 'Mechanical Engineering',
      description: 'Comprehensive mechanical systems design and implementation',
      color: '#FFD700',
      features: [
        'HVAC System Design',
        'Ventilation Systems',
        'Heating & Cooling',
        'Air Conditioning',
        'Mechanical Equipment',
        'Energy Efficiency'
      ],
      details: 'Our mechanical engineering services cover everything from HVAC system design to energy-efficient solutions that optimize building performance and occupant comfort.'
    },
    {
      icon: <Zap />,
      title: 'Electrical Engineering',
      description: 'Complete electrical systems for modern buildings',
      color: '#FFA500',
      features: [
        'Power Distribution',
        'Lighting Design',
        'Electrical Systems',
        'Emergency Power',
        'Smart Building Integration',
        'Energy Management'
      ],
      details: 'From power distribution to smart building integration, our electrical engineering team ensures reliable, efficient, and safe electrical systems.'
    },
    {
      icon: <Building />,
      title: 'Plumbing Engineering',
      description: 'Water supply and drainage system solutions',
      color: '#FFD700',
      features: [
        'Water Supply Systems',
        'Drainage Systems',
        'Plumbing Fixtures',
        'Water Treatment',
        'Irrigation Systems',
        'Waste Management'
      ],
      details: 'Our plumbing engineering services ensure efficient water supply, proper drainage, and sustainable water management solutions.'
    },
    {
      icon: <Flame />,
      title: 'Fire Protection',
      description: 'Comprehensive fire safety and protection systems',
      color: '#DC143C',
      features: [
        'Fire Detection Systems',
        'Fire Suppression',
        'Emergency Lighting',
        'Fire Alarms',
        'Sprinkler Systems',
        'Safety Compliance'
      ],
      details: 'We design and implement fire protection systems that meet all safety standards and provide maximum protection for your building and occupants.'
    }
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content"
          >
            <h1>Our Services</h1>
            <p>Comprehensive MEPF solutions tailored to your project needs</p>
          </motion.div>
        </div>
      </section>

      {/* Services Section with Alternating Layout */}
      <section className="services-section">
        <div className="service-container">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="service-item"
            >
              <motion.div
                className="service-image-wrapper"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={
                    service.title.startsWith('Mechanical') ? images.services.mechanical :
                    service.title.startsWith('Electrical') ? images.services.electrical :
                    service.title.startsWith('Plumbing') ? images.services.plumbing :
                    images.services.fire
                  }
                  alt={service.title}
                  className="service-image"
                />
              </motion.div>
              
              <div className="service-content" id={service.title.toLowerCase().split(' ')[0]}>
                <div className="service-header">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="service-icon"
                    style={{ color: service.color }}
                  >
                    {service.icon}
                  </motion.div>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="service-title"
                  >
                    {service.title}
                  </motion.h2>
                </div>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="service-description"
                >
                  {service.details}
                </motion.p>
                
                <div className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                      className="service-feature"
                    >
                      <CheckCircle className="feature-icon" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="service-cta"
                >
                  <button className="service-btn">
                    Learn More
                    <ArrowRight />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <h2>Our Process</h2>
            <p>How we deliver exceptional results</p>
          </motion.div>

          <div className="process-steps">
            {[
              { step: '01', title: 'Consultation', description: 'We discuss your requirements and project goals' },
              { step: '02', title: 'Design', description: 'Our experts create detailed designs and specifications' },
              { step: '03', title: 'Implementation', description: 'We execute the project with precision and quality' },
              { step: '04', title: 'Completion', description: 'Final testing and handover with ongoing support' }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="process-step"
              >
                <div className="step-number">{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="cta-content"
          >
            <h2>Ready to Get Started?</h2>
            <p>Contact us today to discuss your project requirements</p>
            <button className="btn btn-primary btn-large">
              Get Free Consultation
              <ArrowRight />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services; 