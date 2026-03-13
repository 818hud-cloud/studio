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
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-8 transition-opacity duration-1000">
      <div className="mb-12 text-center flex flex-col items-center">
        <Logo className="h-16 md:h-20 w-auto mb-8 animate-pulse" />
        <p className="text-white font-body tracking-[0.5em] text-[12px] uppercase font-black">Engineering the Future</p>
      </div>
      
      <div className="w-full max-w-sm space-y-4">
        <Progress value={progress} className="h-[3px] bg-white/20" />
        <div className="flex justify-between text-[11px] font-body uppercase tracking-[0.3em] text-white">
          <span className="font-bold">Initializing</span>
          <span className="font-black">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
