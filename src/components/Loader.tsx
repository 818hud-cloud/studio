"use client";

import React, { useEffect, useState } from 'react';
import { Progress } from "@/components/ui/progress";
import { Logo } from '@/components/Logo';

export function Loader({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 8;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-8 transition-opacity duration-1000">
      <div className="mb-12 text-center flex flex-col items-center">
        <Logo className="h-20 md:h-24 w-auto mb-10 animate-pulse" />
        <p className="text-white font-body tracking-[0.6em] text-[12px] uppercase font-black">Engineering Absolute Performance</p>
      </div>
      
      <div className="w-full max-w-sm space-y-6">
        <Progress value={progress} className="h-[2px] bg-white/10" />
        <div className="flex justify-between text-[11px] font-body uppercase tracking-[0.4em] text-white">
          <span className="font-black">Calibrating</span>
          <span className="font-black">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
