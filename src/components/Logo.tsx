import React from 'react';

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 300 80" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="Man Kup Logo"
    >
      <path 
        d="M20 20L40 60L60 20M60 20H80V60M40 60H20" 
        stroke="white" 
        strokeWidth="6" 
        strokeLinecap="square"
      />
      <text 
        x="95" 
        y="55" 
        fill="white" 
        style={{ 
          fontFamily: 'Inter, sans-serif', 
          fontWeight: 900, 
          fontSize: '32px', 
          letterSpacing: '0.1em',
          textTransform: 'uppercase' 
        }}
      >
        Man Kup
      </text>
      <rect x="95" y="62" width="180" height="2" fill="white" fillOpacity="0.3" />
    </svg>
  );
}
