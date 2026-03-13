import React from 'react';

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 300 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        <path
          d="M40 20H60V80H40V20ZM80 20L110 50L140 20V80H120V45L110 55L100 45V80H80V20ZM170 80L185 20H205L220 80H198L195 65H180L177 80H170ZM183 55H192L187.5 35L183 55ZM235 20H255L270 45L285 20H305L280 50L305 80H285L270 55L255 80H235L260 50L235 20Z"
          fill="white"
        />
        <text
          x="40"
          y="95"
          fill="white"
          fontFamily="Playfair Display"
          fontWeight="900"
          fontSize="12"
          letterSpacing="0.8em"
        >
          MAN KUP IMMERSE
        </text>
      </svg>
    </div>
  );
}
