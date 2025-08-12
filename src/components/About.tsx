import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Clock, Target, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: <Users />, number: '500+', label: 'Projects Completed' },
    { icon: <Award />, number: '15+', label: 'Years Experience' },
    { icon: <Clock />, number: '24/7', label: 'Support Available' },
    { icon: <Target />, number: '100%', label: 'Client Satisfaction' }
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We strive for excellence in every project we undertake.',
      icon: <Award />
    },
    {
      title: 'Innovation',
      description: 'We embrace new technologies and innovative solutions.',
      icon: <Target />
    },
    {
      title: 'Reliability',
      description: 'We deliver on our promises with consistent quality.',
      icon: <CheckCircle />
    },
    {
      title: 'Integrity',
      description: 'We maintain the highest standards of professional integrity.',
      icon: <Users />
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content"
          >
            <h1>About Power Cafe</h1>
            <p>Empowering projects with innovative MEPF solutions since 2008</p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="story-text"
            >
              <h2>Our Story</h2>
              <p>
                Power Cafe was founded in 2008 with a vision to revolutionize the MEPF industry
                by providing innovative, sustainable, and cost-effective solutions. What started
                as a small team of passionate engineers has grown into a leading engineering firm
                serving clients across multiple sectors.
              </p>
              <p>
                Our journey has been marked by continuous learning, technological advancement,
                and unwavering commitment to quality. We've successfully completed over 500
                projects, each one reinforcing our reputation for excellence and reliability.
              </p>
              <p>
                Today, Power Cafe stands as a trusted partner for businesses seeking
                comprehensive MEPF solutions that not only meet current needs but also
                anticipate future challenges and opportunities.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="story-image"
            >
              <div className="story-graphic">
                <Users className="story-icon" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="stat-card"
              >
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="value-card"
              >
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-header"
          >
            <h2>Our Team</h2>
            <p>Meet the experts behind our success</p>
          </motion.div>

          <div className="team-grid">
            {[
              {
                name: 'Rajesh Kumar',
                position: 'Founder & CEO',
                expertise: 'Mechanical Engineering',
                experience: '20+ years'
              },
              {
                name: 'Priya Sharma',
                position: 'Technical Director',
                expertise: 'Electrical Engineering',
                experience: '15+ years'
              },
              {
                name: 'Amit Patel',
                position: 'Project Manager',
                expertise: 'Plumbing & Fire',
                experience: '12+ years'
              },
              {
                name: 'Sneha Reddy',
                position: 'Design Engineer',
                expertise: 'MEPF Systems',
                experience: '8+ years'
              }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="team-member"
              >
                <div className="member-avatar">
                  <Users className="avatar-icon" />
                </div>
                <h3>{member.name}</h3>
                <p className="member-position">{member.position}</p>
                <p className="member-expertise">{member.expertise}</p>
                <p className="member-experience">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 