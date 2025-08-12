import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin, Clock, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';

const Careers: React.FC = () => {
  const [activeTab, setActiveTab] = useState('openings');

  const jobOpenings = [
    {
      id: 1,
      title: 'Senior Mechanical Engineer',
      department: 'Mechanical',
      location: 'Mumbai, Maharashtra',
      type: 'Full-time',
      experience: '5-8 years',
      description: 'We are looking for an experienced Mechanical Engineer to lead our mechanical systems design team.',
      requirements: [
        'Bachelor\'s degree in Mechanical Engineering',
        '5+ years of experience in HVAC system design',
        'Proficiency in AutoCAD and Revit',
        'Knowledge of building codes and standards'
      ]
    },
    {
      id: 2,
      title: 'Electrical Design Engineer',
      department: 'Electrical',
      location: 'Mumbai, Maharashtra',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Join our electrical engineering team to design innovative electrical systems for commercial and industrial projects.',
      requirements: [
        'Bachelor\'s degree in Electrical Engineering',
        '3+ years of experience in electrical system design',
        'Experience with power distribution systems',
        'Knowledge of electrical codes and standards'
      ]
    },
    {
      id: 3,
      title: 'Plumbing Engineer',
      department: 'Plumbing',
      location: 'Mumbai, Maharashtra',
      type: 'Full-time',
      experience: '2-4 years',
      description: 'We are seeking a Plumbing Engineer to design efficient water supply and drainage systems.',
      requirements: [
        'Bachelor\'s degree in Mechanical/Civil Engineering',
        '2+ years of experience in plumbing system design',
        'Knowledge of plumbing codes and standards',
        'Experience with BIM software'
      ]
    },
    {
      id: 4,
      title: 'Fire Protection Engineer',
      department: 'Fire Protection',
      location: 'Mumbai, Maharashtra',
      type: 'Full-time',
      experience: '3-6 years',
      description: 'Join our fire protection team to design comprehensive fire safety systems.',
      requirements: [
        'Bachelor\'s degree in Fire Protection Engineering',
        '3+ years of experience in fire protection system design',
        'Knowledge of fire codes and standards',
        'Experience with fire modeling software'
      ]
    }
  ];

  const benefits = [
    {
      icon: <Users />,
      title: 'Great Team',
      description: 'Work with talented and passionate professionals'
    },
    {
      icon: <Briefcase />,
      title: 'Career Growth',
      description: 'Continuous learning and advancement opportunities'
    },
    {
      icon: <Clock />,
      title: 'Flexible Hours',
      description: 'Work-life balance with flexible working hours'
    },
    {
      icon: <MapPin />,
      title: 'Modern Office',
      description: 'State-of-the-art office facilities'
    }
  ];

  return (
    <div className="careers-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content"
          >
            <h1>Join Our Team</h1>
            <p>Build your career with Power Cafe and be part of innovative MEPF solutions</p>
          </motion.div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="careers-tabs">
        <div className="container">
          <div className="tabs-header">
            <button
              className={`tab-btn ${activeTab === 'openings' ? 'active' : ''}`}
              onClick={() => setActiveTab('openings')}
            >
              <Briefcase className="tab-icon" />
              Job Openings
            </button>
            <button
              className={`tab-btn ${activeTab === 'culture' ? 'active' : ''}`}
              onClick={() => setActiveTab('culture')}
            >
              <Users className="tab-icon" />
              Company Culture
            </button>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      {activeTab === 'openings' && (
        <section className="job-openings">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-header"
            >
              <h2>Current Openings</h2>
              <p>Explore opportunities to join our growing team</p>
            </motion.div>

            <div className="jobs-grid">
              {jobOpenings.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="job-card"
                >
                  <div className="job-header">
                    <h3>{job.title}</h3>
                    <span className="job-department">{job.department}</span>
                  </div>
                  
                  <div className="job-details">
                    <div className="job-info">
                      <div className="info-item">
                        <MapPin className="info-icon" />
                        <span>{job.location}</span>
                      </div>
                      <div className="info-item">
                        <Clock className="info-icon" />
                        <span>{job.type}</span>
                      </div>
                      <div className="info-item">
                        <Briefcase className="info-icon" />
                        <span>{job.experience}</span>
                      </div>
                    </div>
                    
                    <p className="job-description">{job.description}</p>
                    
                    <div className="job-requirements">
                      <h4>Requirements:</h4>
                      <ul>
                        {job.requirements.map((requirement, reqIndex) => (
                          <li key={reqIndex}>
                            <CheckCircle className="requirement-icon" />
                            {requirement}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button className="apply-btn">
                      Apply Now
                      <ArrowRight />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Company Culture */}
      {activeTab === 'culture' && (
        <section className="company-culture">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-header"
            >
              <h2>Our Culture</h2>
              <p>Discover what makes Power Cafe a great place to work</p>
            </motion.div>

            <div className="culture-content">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="culture-text"
              >
                <h3>Why Work With Us?</h3>
                <p>
                  At Power Cafe, we believe in fostering a culture of innovation, collaboration, and continuous learning. 
                  Our team members are our greatest asset, and we invest in their growth and development.
                </p>
                <p>
                  We offer a dynamic work environment where creativity is encouraged, ideas are valued, and every team 
                  member has the opportunity to make a meaningful impact on our projects and clients.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="benefits-grid"
              >
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="benefit-card"
                  >
                    <div className="benefit-icon">
                      {benefit.icon}
                    </div>
                    <h4>{benefit.title}</h4>
                    <p>{benefit.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="careers-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="cta-content"
          >
            <h2>Ready to Join Our Team?</h2>
            <p>Send us your resume and let's discuss how you can contribute to our success</p>
            <button className="btn btn-primary btn-large">
              Send Resume
              <ArrowRight />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Careers; 