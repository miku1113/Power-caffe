
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const location = useLocation();

  // Dropdown items for Services
  const servicesDropdownItems = [
    { path: '/services#mechanical', label: 'Mechanical Engineering' },
    { path: '/services#electrical', label: 'Electrical Engineering' },
    { path: '/services#plumbing', label: 'Plumbing Engineering' },
    { path: '/services#fire', label: 'Fire Protection' },
  ];

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services', dropdown: true },
    { path: '/projects', label: 'Projects' },
    { path: '/careers', label: 'Careers' },
    { path: '/contact', label: 'Contact' },
  ];


  return (
    <nav className="navbar modern-navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <Logo size="medium" className="nav-logo-component" />
        </Link>

        <div className="nav-menu">
          {navItems.map((item) =>
            item.dropdown ? (
              <div
                className="nav-link nav-dropdown"
                key={item.path}
                onMouseEnter={() => setServicesDropdown(true)}
                onMouseLeave={() => setServicesDropdown(false)}
                tabIndex={0}
              >
                <span className="nav-link-label">
                  {item.label} <ChevronDown size={16} style={{ marginLeft: 4 }} />
                </span>
                <div className="nav-link-underline"></div>
                {/* Dropdown */}
                <div className={`dropdown-menu${servicesDropdown ? ' show' : ''}`}
                  onMouseEnter={() => setServicesDropdown(true)}
                  onMouseLeave={() => setServicesDropdown(false)}
                >
                  {servicesDropdownItems.map((dropdownItem) => (
                    <Link
                      key={dropdownItem.path}
                      to={dropdownItem.path}
                      className="dropdown-link"
                      onClick={() => setServicesDropdown(false)}
                    >
                      {dropdownItem.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
                <div className="nav-link-underline"></div>
              </Link>
            )
          )}
        </div>

        <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`mobile-menu ${isOpen ? 'open' : ''}`}
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        {navItems.map((item) =>
          item.dropdown ? (
            <div key={item.path} className="mobile-nav-link mobile-dropdown">
              <div
                className="mobile-dropdown-label"
                onClick={() => setServicesDropdown((prev) => !prev)}
              >
                {item.label} <ChevronDown size={16} style={{ marginLeft: 4 }} />
              </div>
              {servicesDropdown && (
                <div className="mobile-dropdown-menu">
                  {servicesDropdownItems.map((dropdownItem) => (
                    <Link
                      key={dropdownItem.path}
                      to={dropdownItem.path}
                      className="mobile-dropdown-link"
                      onClick={() => {
                        setIsOpen(false);
                        setServicesDropdown(false);
                      }}
                    >
                      {dropdownItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={item.path}
              to={item.path}
              className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          )
        )}
      </motion.div>
    </nav>
  );
};

export default Navbar; 