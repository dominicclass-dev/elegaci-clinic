import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-16 h-16" }) => {
  return (
    <div className={`relative ${className}`}>
      <img 
        src="https://i.ibb.co/Mk7pK6CT/LOGO-WEP-1.png" 
        alt="Elegaci clinic Logo" 
        className="w-full h-full object-contain animate-logo-glow logo-white"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
