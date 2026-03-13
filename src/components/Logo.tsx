import React from 'react';

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 300 80"
        className="h-full w-auto fill-current text-white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
            fontSize: '40px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase'
          }}
        >
          MAN KUP
        </text>
        <rect x="0" y="70" width="300" height="2" fill="white" />
      </svg>
    </div>
  );
}
