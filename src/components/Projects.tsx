import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, Zap, Wrench, Flame, Filter, ArrowRight } from 'lucide-react';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Tech Park Complex',
      category: 'commercial',
      services: ['mechanical', 'electrical', 'plumbing', 'fire'],
      description: 'A modern tech park with state-of-the-art MEPF systems',
      image: '/api/placeholder/400/300',
      year: '2023'
    },
    {
      id: 2,
      title: 'Hospital Renovation',
      category: 'healthcare',
      services: ['mechanical', 'electrical', 'fire'],
      description: 'Complete renovation of critical care facilities',
      image: '/api/placeholder/400/300',
      year: '2023'
    },
    {
      id: 3,
      title: 'Residential Tower',
      category: 'residential',
      services: ['mechanical', 'electrical', 'plumbing'],
      description: 'Luxury residential complex with smart home systems',
      image: '/api/placeholder/400/300',
      year: '2022'
    },
    {
      id: 4,
      title: 'Industrial Plant',
      category: 'industrial',
      services: ['mechanical', 'electrical', 'fire'],
      description: 'Large-scale industrial facility with advanced systems',
      image: '/api/placeholder/400/300',
      year: '2022'
    },
    {
      id: 5,
      title: 'Shopping Mall',
      category: 'commercial',
      services: ['mechanical', 'electrical', 'plumbing', 'fire'],
      description: 'Multi-level shopping complex with integrated systems',
      image: '/api/placeholder/400/300',
      year: '2021'
    },
    {
      id: 6,
      title: 'Educational Campus',
      category: 'education',
      services: ['mechanical', 'electrical', 'plumbing'],
      description: 'Modern educational facility with sustainable systems',
      image: '/api/placeholder/400/300',
      year: '2021'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'commercial', label: 'Commercial' },
    { key: 'residential', label: 'Residential' },
    { key: 'industrial', label: 'Industrial' },
    { key: 'healthcare', label: 'Healthcare' },
    { key: 'education', label: 'Education' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'mechanical': return <Wrench />;
      case 'electrical': return <Zap />;
      case 'plumbing': return <Building />;
      case 'fire': return <Flame />;
      default: return <Building />;
    }
  };

  return (
    <div className="projects-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content"
          >
            <h1>Our Projects</h1>
            <p>Discover our portfolio of successful MEPF projects</p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="filters-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="filters"
          >
            {filters.map((filter) => (
              <button
                key={filter.key}
                className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                <Filter className="filter-icon" />
                {filter.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-grid-section">
        <div className="container">
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="project-card"
              >
                <div className="project-image">
                  <div className="project-placeholder">
                    <Building className="project-icon" />
                  </div>
                  <div className="project-overlay">
                    <button className="view-project-btn">
                      View Details
                      <ArrowRight />
                    </button>
                  </div>
                </div>
                
                <div className="project-content">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <span className="project-year">{project.year}</span>
                  </div>
                  
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-services">
                    {project.services.map((service) => (
                      <span key={service} className="service-tag">
                        {getServiceIcon(service)}
                        {service.charAt(0).toUpperCase() + service.slice(1)}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="project-stats">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="stats-content"
          >
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Projects; 