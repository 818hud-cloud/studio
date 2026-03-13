import React from 'react';

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 400 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="Man Kup Logo"
    >
      <path 
        d="M20 20L50 80L80 20M80 20H110V80M50 80H20" 
        stroke="white" 
        strokeWidth="8" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text 
        x="130" 
        y="65" 
        fill="white" 
        style={{ 
          fontFamily: 'Inter, sans-serif', 
          fontWeight: 900, 
          fontSize: '44px', 
          letterSpacing: '0.15em',
          textTransform: 'uppercase' 
        }}
      >
        MAN KUP
      </text>
      <rect x="130" y="75" width="240" height="3" fill="white" />
    </svg>
  );
}