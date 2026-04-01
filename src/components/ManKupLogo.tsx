import React from 'react';

export function ManKupLogo({ className = "", size = "default" }: { className?: string; size?: "sm" | "default" | "lg" | "xl" }) {
  const sizeClasses = {
    sm: "w-32 h-12",
    default: "w-48 h-16", 
    lg: "w-64 h-20",
    xl: "w-80 h-24"
  };

  return (
    <svg
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 320 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background shield shape */}
      <path
        d="M20 10 L280 10 C290 10 300 20 300 30 L300 50 C300 60 290 70 280 70 L160 70 L140 75 L120 70 L20 70 C10 70 0 60 0 50 L0 30 C0 20 10 10 20 10 Z"
        fill="black"
        stroke="white"
        strokeWidth="2"
      />
      
      {/* MAN text */}
      <text
        x="40"
        y="45"
        fontFamily="Arial Black, sans-serif"
        fontSize="24"
        fontWeight="900"
        fill="white"
        letterSpacing="-1"
      >
        MAN
      </text>
      
      {/* KUP text */}
      <text
        x="100"
        y="45"
        fontFamily="Arial Black, sans-serif"
        fontSize="24"
        fontWeight="900"
        fill="white"
        letterSpacing="-1"
      >
        KUP
      </text>
      
      {/* KOLLECTIBLES text */}
      <text
        x="180"
        y="45"
        fontFamily="Arial, sans-serif"
        fontSize="14"
        fontWeight="bold"
        fill="white"
        letterSpacing="2"
      >
        KOLLECTIBLES
      </text>
      
      {/* Decorative elements */}
      <circle cx="165" cy="25" r="3" fill="white" />
      <circle cx="165" cy="55" r="3" fill="white" />
      <line x1="165" y1="28" x2="165" y2="52" stroke="white" strokeWidth="2" />
    </svg>
  );
}
