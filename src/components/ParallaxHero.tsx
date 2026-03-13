"use client";

import React, { useEffect, useRef, useState } from 'react';
import { CupVariant } from '@/lib/variants';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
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

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  // Pure Cinematic Scale (Grow) effect - Hardware Accelerated
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.3]);
  const y = useTransform(smoothProgress, [0, 1], ["0%", "8%"]);
  const brightness = useTransform(smoothProgress, [0, 1], ["brightness(100%)", "brightness(40%)"]);

  return (
    <div ref={containerRef} className="relative w-full h-[180vh] bg-black">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        
        {/* Looping Background Layer - Hardware Accelerated Scales */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div 
              key={variant.id}
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              <motion.div 
                className="w-full h-full will-change-transform"
                style={{ 
                  scale: mounted ? scale : 1, 
                  y: mounted ? y : "0%",
                  filter: mounted ? brightness : "brightness(100%)"
                }}
              >
                <Image 
                  src={variant.backgroundImage} 
                  alt={variant.name}
                  fill
                  priority
                  unoptimized
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/30 z-[1] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-[1] pointer-events-none" />
        </div>

        {/* Dynamic Content Layer - Vibrant High-Contrast White */}
        <div className="relative z-10 w-full px-8 md:px-24 flex items-center justify-between">
          <motion.div className="max-w-xl md:max-w-3xl">
            <h1 className="font-headline text-8xl md:text-[13rem] font-black uppercase tracking-tighter leading-[0.85] mb-6 text-white drop-shadow-2xl">
              {variant.name}
            </h1>
            <h2 className="font-body text-3xl md:text-6xl font-light italic text-white mb-10 opacity-100">
              {variant.subtitle}
            </h2>
            <p className="font-body text-xl md:text-2xl text-white leading-relaxed mb-14 max-w-xl drop-shadow-lg font-medium opacity-100">
              {variant.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-8">
              <Button className="rounded-full bg-white text-black font-body uppercase tracking-[0.5em] px-16 py-9 text-xs font-black hover:scale-105 transition-all shadow-white/20 shadow-2xl">
                Shop Now
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-white text-white font-body uppercase tracking-[0.5em] px-16 py-9 text-xs font-black hover:bg-white/10 transition-all">
                The Story
              </Button>
            </div>
          </motion.div>

          {/* Persistent Navigation Controls */}
          <div className="absolute right-12 md:right-24 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-16">
            <div className="font-headline text-8xl md:text-[12rem] font-black opacity-10 text-white select-none pointer-events-none">
              {variant.id}
            </div>
            
            <div className="flex flex-col gap-8">
              <button 
                onClick={onPrev}
                disabled={isLoadingVariant}
                className="group p-5 rounded-full border border-white/40 hover:border-white hover:bg-white/10 transition-all disabled:opacity-30"
              >
                <ChevronUp className="w-8 h-8 text-white group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <div className="w-[2px] h-20 bg-gradient-to-b from-transparent via-white/50 to-transparent mx-auto" />
              
              <button 
                onClick={onNext}
                disabled={isLoadingVariant}
                className="group p-5 rounded-full border border-white/40 hover:border-white hover:bg-white/10 transition-all disabled:opacity-30"
              >
                <ChevronDown className="w-8 h-8 text-white group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Persistent Scroll Call-to-Action */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8 z-20">
          <div className="w-[1px] h-24 bg-gradient-to-b from-white via-white to-transparent animate-pulse" />
          <span className="text-[10px] uppercase tracking-[1.2em] text-white font-black drop-shadow-lg">Scroll To Explore</span>
        </div>
      </div>
    </div>
  );
}
