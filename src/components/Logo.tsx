import React from 'react';
import Image from 'next/image';

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={className}>
      <Image 
        src="https://i.ibb.co/996kPH9N/Whisk-imz5umnhdjykz2m10ymmjwotgtmwqtl2izyx0co.png"
        alt="Man Kup Logo"
        width={200}
        height={60}
        className="object-contain h-full w-auto brightness-0 invert"
        priority
      />
    </div>
  );
}