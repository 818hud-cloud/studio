import React from 'react';
import Image from 'next/image';

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={className}>
      <Image 
        src="https://i.ibb.co/996kPH9N/Whisk-imz5umnhdjykz2m10ymmjwotgtmwqtl2izyx0co.png"
        alt="Man Kup Logo"
        width={300}
        height={100}
        className="h-full w-auto object-contain brightness-0 invert"
        priority
      />
    </div>
  );
}
