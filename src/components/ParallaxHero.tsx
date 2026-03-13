"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';

interface ParallaxHeroProps {
  variant: CupVariant;
  onPrev: () => void;
  onNext: () => void;
  isLoadingVariant: boolean;
}

export function ParallaxHero({ variant, onPrev, onNext, isLoadingVariant }: ParallaxHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [preloading, setPreloading] = useState(true);

  useEffect(() => {
    setMounted(true);
    // Simulate preloading
    const timer = setTimeout(() => setPreloading(false), 1000);
    return () => clearTimeout(timer);
  }, [variant]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const contentOpacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [1, 1, 1, 0]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -50]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.1]);

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Background Layer */}
        <motion.div 
          style={{ scale: bgScale }}
          className="absolute inset-0 z-0 bg-black"
        >
          <div className="relative w-full h-full">
            <Image 
              src={variant.frames[0]}
              alt={variant.name}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/50 z-[1]" />
        </motion.div>

        {/* Loading Overlay */}
        {(preloading || isLoadingVariant) && (
          <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center transition-opacity duration-700">
            <Loader2 className="w-16 h-16 text-white animate-spin mb-6" />
            <span className="text-[11px] uppercase tracking-[0.6em] text-white font-black animate-pulse">Initializing Interface</span>
          </div>
        )}

        {/* Hero Content */}
        {mounted && (
          <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between h-full pointer-events-none">
            <motion.div 
              style={{ opacity: contentOpacity, y: contentY }}
              className="max-w-2xl pointer-events-auto"
            >
              <motion.h1 
                className="font-headline text-8xl md:text-[12rem] font-black uppercase tracking-tighter leading-[0.75] mb-8 text-white text-glow"
              >
                {variant.name}
              </motion.h1>
              <motion.h2 
                className="font-body text-4xl md:text-6xl font-light italic text-white mb-10 tracking-tight"
              >
                {variant.subtitle}
              </motion.h2>
              <motion.p 
                className="font-body text-xl md:text-2xl text-white leading-relaxed mb-16 max-w-xl font-black"
              >
                {variant.description}
              </motion.p>

              <div className="flex flex-col sm:flex-row gap-8">
                <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.4em] px-16 py-10 text-[11px] font-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                  Order Now
                </Button>
                <Button variant="outline" className="rounded-full bg-transparent border-white border-2 text-white font-body uppercase tracking-[0.4em] px-16 py-10 text-[11px] font-black hover:bg-white/10 transition-all">
                  Technical Specs
                </Button>
              </div>
            </motion.div>

            {/* Navigation Strip - Vertically Centered on Right */}
            <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-12 pointer-events-auto">
              <div className="font-headline text-[10rem] md:text-[14rem] font-black opacity-10 text-white select-none pointer-events-none mb-4">
                {variant.id}
              </div>
              
              <div className="flex flex-col gap-6">
                <button 
                  onClick={onPrev}
                  disabled={isLoadingVariant || preloading}
                  className="group p-5 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  <ChevronUp className="w-8 h-8" />
                </button>
                
                <div className="w-[2px] h-12 bg-white/40 mx-auto" />
                
                <button 
                  onClick={onNext}
                  disabled={isLoadingVariant || preloading}
                  className="group p-5 rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition-all disabled:opacity-20 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  <ChevronDown className="w-8 h-8" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Scroll Indicator */}
        {mounted && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 z-20 pointer-events-none">
            <div className="w-[2px] h-16 bg-gradient-to-b from-white to-transparent" />
            <span className="text-[10px] uppercase tracking-[1.2em] text-white font-black text-glow">Scroll Down</span>
          </div>
        )}
      </div>
    </div>
  );
}
