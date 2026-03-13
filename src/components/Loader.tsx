"use client";

import React, { useEffect, useState } from 'react';
import { Progress } from "@/components/ui/progress";
import Image from 'next/image';

export function Loader({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 2;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center p-8 transition-opacity duration-1000">
      <div className="mb-12 text-center flex flex-col items-center">
        <Image 
          src="https://i.ibb.co/996kPH9N/Whisk-imz5umnhdjykz2m10ymmjwotgtmwqtl2izyx0co.png" 
          alt="Man Kup Logo" 
          width={280} 
          height={80} 
          className="h-16 w-auto object-contain mb-6 brightness-0 invert" 
          priority
        />
        <p className="text-accent font-body tracking-widest text-[10px] uppercase">Engineering the Future</p>
      </div>
      
      <div className="w-full max-w-md space-y-4">
        <Progress value={progress} className="h-1 bg-muted" />
        <div className="flex justify-between text-[10px] font-body uppercase tracking-tighter text-muted-foreground">
          <span>Initializing Sequence</span>
          <span>Loading {progress}%</span>
        </div>
      </div>
    </div>
  );
}
