import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onShowForm: () => void;
}

const Footer: React.FC<FooterProps> = ({ onShowForm }) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/careers', label: 'Careers' },
    { path: '/contact', label: 'Contact' }
  ];

  const services = [
    { path: '/services', label: 'Mechanical Engineering' },
    { path: '/services', label: 'Electrical Engineering' },
    { path: '/services', label: 'Plumbing Engineering' },
    { path: '/services', label: 'Fire Protection' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-section">
              <div className="footer-logo">
                <Logo size="large" showTagline={true} className="footer-logo-component" />
              </div>
              <p className="footer-description">
                Leading MEPF engineering solutions provider with over 15 years of experience
                in delivering innovative and sustainable building systems.
              </p>
              <div className="footer-social">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">Twitter</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">Facebook</a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      <ArrowRight className="link-icon" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h3>Our Services</h3>
              <ul className="footer-links">
                {services.map((service) => (
                  <li key={service.label}>
                    <Link to={service.path} className="footer-link">
                      <ArrowRight className="link-icon" />
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h3>Contact Info</h3>
              <div className="footer-contact">
                <div className="contact-item">
                  <Phone className="contact-icon" />
                  <div>
                    <p>+91 98765 43210</p>
                    <p>+91 98765 43211</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail className="contact-icon" />
                  <div>
                    <p>info@powercafe.com</p>
                    <p>support@powercafe.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <p>123 Power Street</p>
                    <p>Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="footer-cta">
            <div className="cta-content">
              <h3>Ready to Start Your Project?</h3>
              <p>Get in touch with us for a free consultation and quote</p>
              <button onClick={onShowForm} className="cta-btn">
                Get Free Quote
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-content">
            <p>&copy; {currentYear} Power Cafe. All rights reserved.</p>
            <div className="bottom-links">
              <Link to="/privacy" className="bottom-link">Privacy Policy</Link>
              <Link to="/terms" className="bottom-link">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 