import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Wrench, Building, Flame, ArrowRight, CheckCircle } from 'lucide-react';
import images from '../assets/images';
import '../styles/NewServices.css';

const ServicesSection: React.FC = () => {
	const services = [
		{
			icon: <Zap className="home-services__icon-svg" />,
			title: 'Electrical Engineering',
			description: 'Complete electrical systems design and implementation for modern buildings.',
			details: [
				'Power Distribution Systems',
				'Lighting Design & Controls',
				'Emergency Power Systems',
				'Smart Building Integration'
			],
			image: images.services.electrical,
			color: '#3b82f6'
		},
		{
			icon: <Wrench className="home-services__icon-svg" />,
			title: 'Mechanical Engineering',
			description: 'Advanced HVAC and mechanical systems for optimal building performance.',
			details: [
				'HVAC System Design',
				'Energy Efficiency Solutions',
				'Building Automation',
				'Maintenance Planning'
			],
			image: images.gallery.gallery1,
			color: '#10b981'
		},
		{
			icon: <Building className="home-services__icon-svg" />,
			title: 'Plumbing Engineering',
			description: 'Comprehensive plumbing and water management systems design.',
			details: [
				'Water Supply Systems',
				'Drainage & Waste Management',
				'Water Conservation',
				'Backflow Prevention'
			],
			image: images.services.plumbing,
			color: '#8b5cf6'
		},
		{
			icon: <Flame className="home-services__icon-svg" />,
			title: 'Fire Protection',
			description: 'Comprehensive fire safety and protection systems for your safety.',
			details: [
				'Fire Detection Systems',
				'Sprinkler Design & Installation',
				'Emergency Evacuation Plans',
				'Fire Safety Compliance'
			],
			image: images.services.fire,
			color: '#ef4444'
		}
	];

	return (
		<section className="home-services">
			<div className="container">
				<div className="section-header text-left">
					<h2>Professional Engineering Services</h2>
					<p className="section-description">
						We deliver cutting-edge engineering solutions that combine innovation, 
						reliability, and sustainability for your projects.
					</p>
				</div>

				<div className="home-services__rows">
					{services.map((service, index) => (
						<div 
							key={service.title} 
							className={`home-services__row ${index % 2 === 1 ? 'reverse' : ''}`}
						>
							<div className="home-services__image">
								<img 
									src={service.image} 
									alt={service.title}
									className="service-image"
								/>
								<div className="image-overlay"></div>
							</div>
							
							<div className="home-services__info">
								<div className="home-services__header">
									<div className="home-services__title-block">
										<h3 className="home-services__title">{service.title}</h3>
										<p className="home-services__desc">{service.description}</p>
									</div>
								</div>
								
								<div className="home-services__features">
									{service.details.map((detail, detailIndex) => (
										<div key={detailIndex} className="home-services__feature-item">
											<CheckCircle className="home-services__feature-icon" />
											<span className="home-services__feature-text">{detail}</span>
										</div>
									))}
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ServicesSection;
