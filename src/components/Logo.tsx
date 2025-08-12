import React from 'react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showTagline?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', showTagline = false, className = '' }) => {
  const imageSizes = {
    small: { width: '64px', height: 'auto', maxHeight: '64px' },
    medium: { width: '120px', height: 'auto', maxHeight: '60px' },
    large: { width: '160px', height: 'auto', maxHeight: '80px' }
  };

  return (
    <div className={`logo-container ${className}`}>
      <img 
        src="/logo.png" 
        alt="Power Cafe Logo" 
        className="logo-image"
        style={imageSizes[size]}
        onError={(e) => {
          console.error('Logo image failed to load');
          // You could set a fallback image here if needed
        }}
      />
      {showTagline && (
        <div className="logo-tagline">
          MEPF CONSULTANT
        </div>
      )}
    </div>
  );
};

export default Logo; 