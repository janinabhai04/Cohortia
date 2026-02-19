
import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeMap[size]} ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_12px_rgba(16,185,129,0.4)]"
      >
        <defs>
          <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" /> {/* Blue */}
            <stop offset="50%" stopColor="#0ea5e9" /> {/* Sky */}
            <stop offset="100%" stopColor="#10b981" /> {/* Emerald */}
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Network Edges (Connections) forming the 'C' */}
        <g stroke="url(#networkGradient)" strokeWidth="1.5" strokeOpacity="0.6">
          {/* Outer Ring of C */}
          <line x1="85" y1="35" x2="60" y2="20" />
          <line x1="60" y1="20" x2="35" y2="35" />
          <line x1="35" y1="35" x2="25" y2="60" />
          <line x1="25" y1="60" x2="35" y2="85" />
          <line x1="35" y1="85" x2="60" y2="100" />
          <line x1="60" y1="100" x2="85" y2="85" />

          {/* Inner Ring / Cross Connections */}
          <line x1="75" y1="45" x2="55" y2="35" />
          <line x1="55" y1="35" x2="40" y2="45" />
          <line x1="40" y1="45" x2="35" y2="60" />
          <line x1="35" y1="60" x2="40" y2="75" />
          <line x1="40" y1="75" x2="55" y2="85" />
          <line x1="55" y1="85" x2="75" y2="75" />

          {/* Triangular/Hexagonal Fillers */}
          <line x1="60" y1="20" x2="55" y2="35" />
          <line x1="35" y1="35" x2="40" y2="45" />
          <line x1="25" y1="60" x2="35" y2="60" />
          <line x1="35" y1="85" x2="40" y2="75" />
          <line x1="60" y1="100" x2="55" y2="85" />
          
          <line x1="55" y1="35" x2="35" y2="60" />
          <line x1="35" y1="60" x2="55" y2="85" />
        </g>

        {/* Network Nodes (Vertices) */}
        <g fill="url(#networkGradient)" filter="url(#glow)">
          {/* Outer Nodes */}
          <circle cx="85" cy="35" r="4" />
          <circle cx="60" cy="20" r="4" />
          <circle cx="35" cy="35" r="4" />
          <circle cx="25" cy="60" r="5" />
          <circle cx="35" cy="85" r="4" />
          <circle cx="60" cy="100" r="4" />
          <circle cx="85" cy="85" r="4" />

          {/* Inner Nodes */}
          <circle cx="75" cy="45" r="3" />
          <circle cx="55" cy="35" r="3" />
          <circle cx="40" cy="45" r="3" />
          <circle cx="35" cy="60" r="3" />
          <circle cx="40" cy="75" r="3" />
          <circle cx="55" cy="85" r="3" />
          <circle cx="75" cy="75" r="3" />
          
          {/* Accent Nodes for 'C' terminals */}
          <circle cx="85" cy="35" r="2" fill="white" fillOpacity="0.8" />
          <circle cx="85" cy="85" r="2" fill="white" fillOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
